export * from "./delivery";

export type OrderItem = {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: string;
  products: {
    id: number;
    title: string;
    media: {
      id: number;
      filename: string;
      mime_type: string;
    } | null;
  };
};

export type Order = {
  id: number;
  user_id: string;
  total_price: string;
  status: string;
  created_at: string;
  updated_at: string;
  order_items: OrderItem[];
  deliveries?: {
    id: number;
    order_id: number;
    status: string;
    current_lat: string | number | null;
    current_lng: string | number | null;
  } | null;
};

export type CreateOrderItemPayload = {
  productId: number;
  quantity: number;
  price: number;
};

export type PaymentRedirect = { url: string } | { error: string };

export type PaymentConfirmation =
  | { paid: true }
  | { paid: false; error: string };

export type CreateOrderPayload = {
  totalPrice: number;
  items: CreateOrderItemPayload[];
};

