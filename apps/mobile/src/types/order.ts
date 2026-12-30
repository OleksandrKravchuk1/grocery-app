import { Product } from "@/src/types/product";

export type Order = {
    id: string;
    user_id: string;
    total_price: number;
    status: string;
    created_at: string;
    delivery_address: string | null;
    delivery_lat: number | null;
    delivery_lng: number | null;
    order_items?: {
        id: string;
        product_id: number;
        quantity: number;
        price: number;
        product?: Product;
    }[];
};