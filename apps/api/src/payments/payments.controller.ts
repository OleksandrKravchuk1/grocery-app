import {
  Body,
  Controller,
  Headers,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { RawBodyRequest } from '@nestjs/common';
import type { Request } from 'express';
import { SupabaseAuthGuard } from '../auth/supabase.guard';
import { ConfirmPaymentDto } from './dto/confirm-payment.dto';
import { PaymentsService } from './payments.service';

type AuthRequest = { user: { userId: string } };

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('orders/:orderId/sheet')
  @UseGuards(SupabaseAuthGuard)
  createPaymentSheet(
    @Req() req: AuthRequest,
    @Param('orderId', ParseIntPipe) orderId: number,
  ) {
    return this.paymentsService.createPaymentSheet(orderId, req.user.userId);
  }

  @Post('orders/:orderId/checkout')
  @UseGuards(SupabaseAuthGuard)
  createCheckoutSession(
    @Req() req: AuthRequest,
    @Param('orderId', ParseIntPipe) orderId: number,
  ) {
    return this.paymentsService.createCheckoutSession(orderId, req.user.userId);
  }

  @Post('orders/:orderId/confirm')
  @HttpCode(200)
  @UseGuards(SupabaseAuthGuard)
  confirmPayment(
    @Req() req: AuthRequest,
    @Param('orderId', ParseIntPipe) orderId: number,
    @Body() body: ConfirmPaymentDto,
  ) {
    return this.paymentsService.confirmPayment(orderId, req.user.userId, body);
  }

  // Called by Stripe, so it is protected by the signature instead of the guard.
  @Post('webhook')
  @HttpCode(200)
  handleWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers('stripe-signature') signature?: string,
  ) {
    return this.paymentsService.handleWebhook(req.rawBody, signature);
  }
}
