import { ProductDetailsView } from "@/src/features/product/ui/views/ProductDetailsView";
import { useLocalSearchParams } from "expo-router";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <ProductDetailsView productId={Number(id)} />;
}
