import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { DeliveriesService } from 'src/deliveries/deliveries.service';
import { calculateOrderTotal } from './order-pricing';

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private deliveriesService: DeliveriesService,
  ) { }

  async getUserOrders(userId: string) {
    return this.prisma.orders.findMany({
      where: { user_id: userId },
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
    const restaurantCoord = { lat: 50.4501, lng: 30.5234 };
    const userCoord = { lat: 50.4550, lng: 30.5300 };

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

    const order = await this.prisma.$transaction(async (tx) => {
      const newOrder = await tx.orders.create({
        data: {
          user_id: userId,
          total_price: totalPrice,
          status: 'pending',
          order_items: {
            create: items,
          },
        },
      });

      await tx.deliveries.create({
        data: {
          order_id: newOrder.id,
          status: 'pending',
          restaurant_lat: restaurantCoord.lat,
          restaurant_lng: restaurantCoord.lng,
          user_lat: userCoord.lat,
          user_lng: userCoord.lng,
          current_lat: restaurantCoord.lat,
          current_lng: restaurantCoord.lng,
        },
      });

      return newOrder;
    });

    this.deliveriesService.startSimulation(order.id, restaurantCoord, userCoord);

    return order;
  }
}
