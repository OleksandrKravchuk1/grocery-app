import { IsOptional, Matches } from 'class-validator';

/** Mobile sends paymentIntentId, web sends the Checkout sessionId. */
export class ConfirmPaymentDto {
  @IsOptional()
  @Matches(/^pi_\w+$/)
  paymentIntentId?: string;

  @IsOptional()
  @Matches(/^cs_\w+$/)
  sessionId?: string;
}
