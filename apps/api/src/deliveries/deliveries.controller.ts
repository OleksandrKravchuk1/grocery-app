import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Req,
  UseGuards,
} from '@nestjs/common';
import { SupabaseAuthGuard } from '../auth/supabase.guard';
import { DeliveriesService } from './deliveries.service';

@Controller('deliveries') 
@UseGuards(SupabaseAuthGuard)
export class DeliveriesController {
  constructor(private readonly deliveriesService: DeliveriesService) { }

  @Get(':orderId/status')
  async getStatus(
    @Req() req: { user: { userId: string } },
    @Param('orderId', ParseIntPipe) orderId: number,
  ) {
    const delivery = await this.deliveriesService.getDeliveryStatus(
      orderId,
      req.user.userId,
    );
    if (!delivery) {
      return { status: 'pending' };
    }
    return {
      status: delivery.status,
      location:
        delivery.current_lat && delivery.current_lng
          ? {
              latitude: Number(delivery.current_lat),
              longitude: Number(delivery.current_lng),
            }
          : null,
    };
  }
}
