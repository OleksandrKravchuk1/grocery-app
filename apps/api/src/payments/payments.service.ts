import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { AWAITING_PAYMENT, OrdersService } from 'src/orders/orders.service';
import { ConfirmPaymentDto } from './dto/confirm-payment.dto';

const CURRENCY = 'usd';
const MIN_AMOUNT_CENTS = 50;

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);
  private client?: Stripe;

  constructor(
    private readonly config: ConfigService,
    private readonly ordersService: OrdersService,
  ) {}

  async createPaymentSheet(orderId: number, userId: string) {
    const { amount, metadata, idempotencyKey } = await this.preparePayment(
      orderId,
      userId,
    );

    const intent = await this.stripe.paymentIntents.create(
      {
        amount,
        currency: CURRENCY,
        allowed_payment_method_types: ['card'],
        metadata,
      },
      { idempotencyKey: `${idempotencyKey}-sheet` },
    );

    return { clientSecret: intent.client_secret, paymentIntentId: intent.id };
  }

  async createCheckoutSession(orderId: number, userId: string) {
    const { amount, metadata, idempotencyKey } = await this.preparePayment(
      orderId,
      userId,
    );
    const webUrl =
      this.config.get<string>('WEB_URL') || 'http://localhost:3001';

    const session = await this.stripe.checkout.sessions.create(
      {
        mode: 'payment',
        allowed_payment_method_types: ['card'],
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: CURRENCY,
              unit_amount: amount,
              product_data: { name: `Grabber order #${orderId}` },
            },
          },
        ],
        payment_intent_data: { metadata },
        success_url: `${webUrl}/orders/payment?order_id=${orderId}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${webUrl}/cart`,
      },
      { idempotencyKey: `${idempotencyKey}-checkout` },
    );

    return { url: session.url };
  }

  async confirmPayment(
    orderId: number,
    userId: string,
    { paymentIntentId, sessionId }: ConfirmPaymentDto,
  ) {
    await this.getOrder(orderId, userId);

    const intentId =
      paymentIntentId ?? (sessionId && (await this.getIntentId(sessionId)));
    if (!intentId) {
      throw new BadRequestException('paymentIntentId or sessionId is required');
    }

    const intent = await this.getIntent(intentId);
    if (
      intent.metadata.order_id !== String(orderId) ||
      intent.metadata.user_id !== userId
    ) {
      throw new BadRequestException('Payment does not belong to this order');
    }

    await this.completeOrder(intent);
    return { paid: true };
  }

  /** Covers customers who paid but closed the app before it confirmed. */
  async handleWebhook(rawBody?: Buffer, signature?: string) {
    const secret = this.config.get<string>('STRIPE_WEBHOOK_SECRET');
    if (!secret) {
      throw new ServiceUnavailableException('Webhook is not configured');
    }

    let event: Stripe.Event;
    try {
      event = this.stripe.webhooks.constructEvent(
        rawBody ?? '',
        signature ?? '',
        secret,
      );
    } catch {
      throw new BadRequestException('Invalid webhook signature');
    }

    if (
      event.type === 'payment_intent.succeeded' &&
      event.data.object.metadata.order_id
    ) {
      try {
        await this.completeOrder(await this.getIntent(event.data.object.id));
      } catch (error) {
        // Retrying cannot fix a rejected payment; other errors make Stripe retry.
        if (!(error instanceof HttpException) || error.getStatus() >= 500) {
          throw error;
        }
        this.logger.error(
          `Payment ${event.data.object.id} rejected: ${error.message}`,
        );
      }
    }

    return { received: true };
  }

  private get stripe(): Stripe {
    if (!this.client) {
      const key = this.config.get<string>('STRIPE_SECRET_KEY');
      if (!key) {
        throw new ServiceUnavailableException('Payments are not configured');
      }
      this.client = new Stripe(key);
    }
    return this.client;
  }

  private async getOrder(orderId: number, userId: string) {
    const order = await this.ordersService.findUserOrder(orderId, userId);
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  private async preparePayment(orderId: number, userId: string) {
    const order = await this.getOrder(orderId, userId);
    if (order.status !== AWAITING_PAYMENT) {
      throw new BadRequestException('Order is already paid');
    }

    const amount = this.toCents(order.total_price);
    if (amount < MIN_AMOUNT_CENTS) {
      throw new BadRequestException('Order total is below the $0.50 minimum');
    }

    return {
      amount,
      metadata: { order_id: String(orderId), user_id: userId },
      idempotencyKey: `order-${orderId}-${order.created_at.getTime()}`,
    };
  }

  private async getIntentId(sessionId: string) {
    const session = await this.fromStripe(() =>
      this.stripe.checkout.sessions.retrieve(sessionId),
    );
    if (!session.payment_intent) {
      throw this.notPaid();
    }
    return typeof session.payment_intent === 'string'
      ? session.payment_intent
      : session.payment_intent.id;
  }

  private getIntent(id: string) {
    return this.fromStripe(() =>
      this.stripe.paymentIntents.retrieve(id, { expand: ['latest_charge'] }),
    );
  }

  /** Marks the order as paid only if Stripe holds the full amount for it. */
  private async completeOrder(intent: Stripe.PaymentIntent) {
    const orderId = Number(intent.metadata.order_id);
    const order = await this.getOrder(orderId, intent.metadata.user_id);

    const charge = intent.latest_charge;
    const refunded =
      !!charge && typeof charge !== 'string' && charge.amount_refunded > 0;
    if (intent.status !== 'succeeded' || refunded) {
      throw this.notPaid();
    }
    if (
      intent.currency !== CURRENCY ||
      intent.amount_received !== this.toCents(order.total_price)
    ) {
      throw new BadRequestException('Payment does not match the order total');
    }

    await this.ordersService.markPaid(orderId);
  }

  private toCents(total: { toString(): string } | null) {
    return Math.round(Number(total ?? 0) * 100);
  }

  private notPaid() {
    return new HttpException('Order is not paid', HttpStatus.PAYMENT_REQUIRED);
  }

  /** An unknown payment id is a client error, not a server failure. */
  private async fromStripe<T>(request: () => Promise<T>): Promise<T> {
    try {
      return await request();
    } catch (error) {
      if (error instanceof Stripe.errors.StripeInvalidRequestError) {
        throw new BadRequestException('Payment not found');
      }
      throw error;
    }
  }
}
