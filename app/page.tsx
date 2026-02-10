"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { getProducts } from "@/services/api";
import { ProductList } from "@/components/ProductList/ProductList";
import Modal from "@/components/Modal/Modal";
import ProductForm from "@/components/ProductForm/ProductForm";

export default function ProductsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const searchParams = useSearchParams();
  const sortType = searchParams.get("sort") || "name";

  const { data: products = [] } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
  const sortedProducts = [...products];
  if (sortType === "name") {
    sortedProducts.sort((a, b) => {
      const nameRes = a.name.localeCompare(b.name);
      return nameRes !== 0 ? nameRes : b.count - a.count;
    });
  } else if (sortType === "count") {
    sortedProducts.sort((a, b) => b.count - a.count);
  }

  return (
    <div>
      <div>
        <h1>Product Shop</h1>
        <button onClick={() => setIsModalOpen(true)}>+ Add Product</button>
      </div>

      <ProductList products={sortedProducts} />

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <ProductForm onCancel={() => setIsModalOpen(false)} />
        </Modal>
      )}
    </div>
  );
}
