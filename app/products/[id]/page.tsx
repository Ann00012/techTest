import { QueryClient, HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { findProductByID } from "@/services/api";
import ProductDetail from "./ProductDetail";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["product", id],
    queryFn: () => findProductByID(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductDetail />
    </HydrationBoundary>
  );
}