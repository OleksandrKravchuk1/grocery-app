import { CategoryProductsView } from "@/src/features/category/ui/views/CategoryProductsView";
import { useNumericRouteParam } from "@/src/hooks/useNumaricRouteParam";

export default function CategoryProductsScreen() {
  const categoryId = useNumericRouteParam("categoryId");

  return <CategoryProductsView categoryId={categoryId} />;
}
