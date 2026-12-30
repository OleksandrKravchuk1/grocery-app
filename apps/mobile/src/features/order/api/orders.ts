import { api } from '@/src/api/client';
import { CartItem } from "@/src/types/product";
import { DeliveryStatusResponse } from '@/src/types/delivery';

type OrderProps = {
  userId: string;
  items: CartItem[];
  price: number;
  deliveryType?: 'priority' | 'standard';
  deliveryAddress: { text: string; latitude: number; longitude: number };
};

export async function createOrder({ items, price, deliveryType, deliveryAddress }: OrderProps) {
  const payload = {
    totalPrice: price,
    deliveryType,
    deliveryAddress,
    items: items.map((item) => ({
      productId: item.product.id,
      quantity: item.quantity,
      price: item.product.price,
    })),
  };

  try {
    const { data } = await api.post('/orders', payload);
    return data;
  } catch (error: any) {
    console.error("Backend error:", error.response?.data || error.message);
    throw error;
  }
}

// The API sends decimals as strings.
const toCoord = (value?: string | null) => (value ? Number(value) : null);

const mapOrderItems = (orderItems: any[]) => {
  if (!orderItems) return [];
  return orderItems.map((item: any) => {
    if (item.products) {
      item.product = {
        ...item.products,
        image: item.products.media?.filename
          ? `${process.env.EXPO_PUBLIC_SUPABASE_URL}/storage/v1/object/public/products/${item.products.media.filename}`
          : '',
      };
      delete item.products;
    }
    return item;
  });
};

export async function getOrdersByUserId() {
  const { data } = await api.get('/orders');
  return data.map((order: any) => ({
    ...order,
    total_price: parseFloat(order.total_price || 0),
    delivery_lat: toCoord(order.delivery_lat),
    delivery_lng: toCoord(order.delivery_lng),
    order_items: mapOrderItems(order.order_items),
  }));
}

export async function getOrderById(orderId: string) {
  const orders = await getOrdersByUserId();
  const order = orders.find((o: any) => o.id === Number(orderId));

  if (!order) throw new Error("Order not found");

  return order;
}

export async function getDeliveryStatus(orderId: number): Promise<DeliveryStatusResponse> {
  const { data } = await api.get<DeliveryStatusResponse>(`/deliveries/${orderId}/status`);
  return data;
}
