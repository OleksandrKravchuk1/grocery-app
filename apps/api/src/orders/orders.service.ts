import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { DeliveriesService } from 'src/deliveries/deliveries.service';
import { calculateOrderTotal } from './order-pricing';

/** The order is saved but not paid: hidden from the customer and not delivered. */
export const AWAITING_PAYMENT = 'awaiting_payment';

const RESTAURANT_COORD = { lat: 50.4501, lng: 30.5234 };
const USER_COORD = { lat: 50.455, lng: 30.53 };

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private deliveriesService: DeliveriesService,
  ) { }

  async getUserOrders(userId: string) {
    return this.prisma.orders.findMany({
      where: {
        user_id: userId,
        // Old orders may have no status, and SQL would drop them from "not".
        OR: [{ status: null }, { status: { not: AWAITING_PAYMENT } }],
      },
      include: {
        order_items: {
          include: {
            products: {
              include: { media: true }
            }
          }
        },
        deliveries: true,
      },
      orderBy: { created_at: 'desc' }
    });
  }

  async createOrder(userId: string, data: CreateOrderDto) {
    const products = await this.prisma.products.findMany({
      where: { id: { in: data.items.map((item) => item.productId) } },
      select: { id: true, price: true },
    });
    const priceById = new Map(products.map(({ id, price }) => [id, price]));

    const items = data.items.map(({ productId, quantity }) => {
      const price = priceById.get(productId);
      if (!price) {
        throw new BadRequestException(`Product ${productId} is not available`);
      }
      return { product_id: productId, quantity, price };
    });
    const totalPrice = calculateOrderTotal(items, data.deliveryType);

    return this.prisma.orders.create({
      data: {
        user_id: userId,
        total_price: totalPrice,
        status: AWAITING_PAYMENT,
        order_items: {
          create: items,
        },
      },
    });
  }

  async findUserOrder(orderId: number, userId: string) {
    return this.prisma.orders.findFirst({
      where: { id: orderId, user_id: userId },
    });
  }

  /** Call only after Stripe has confirmed the payment. Safe to call twice. */
  async markPaid(orderId: number) {
    const started = await this.prisma.$transaction(async (tx) => {
      const { count } = await tx.orders.updateMany({
        where: { id: orderId, status: AWAITING_PAYMENT },
        data: { status: 'pending' },
      });
      if (count === 0) return false;

      await tx.deliveries.create({
        data: {
          order_id: orderId,
          status: 'pending',
          restaurant_lat: RESTAURANT_COORD.lat,
          restaurant_lng: RESTAURANT_COORD.lng,
          user_lat: USER_COORD.lat,
          user_lng: USER_COORD.lng,
          current_lat: RESTAURANT_COORD.lat,
          current_lng: RESTAURANT_COORD.lng,
        },
      });
      return true;
    });

    if (started) {
      void this.deliveriesService.startSimulation(
        orderId,
        RESTAURANT_COORD,
        USER_COORD,
      );
    }
  }
}
