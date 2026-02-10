"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct } from "@/services/api";
import { type Product } from "@/types/type";
import css from "./ProductList.module.css";
import toast from "react-hot-toast";
import Link from "next/link";
import Image from "next/image";
interface ProductListProps {
  products: Product[];
}

export const ProductList = ({ products }: ProductListProps) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (id: string) => deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product removed!");
    },
    onError: () => {
      toast.error("Failed to delete product.");
    },
  });

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      mutation.mutate(id);
    }
  };

  if (products.length === 0) {
    return <p className={css.empty}>No products available.</p>;
  }

  return (
    <ul className={css.list}>
      {products.map((product: Product) => (
        <li key={product.id} className={css.listItem}>
          <div className={css.imageWrapper}>
            <Image
              width={200}
              height={200}
              src={product.imageUrl}
              alt={product.name}
              className={css.image}
            />
          </div>

          <div className={css.info}>
            <h2 className={css.title}>{product.name}</h2>
            <p className={css.details}>
              Count: <strong>{product.count}</strong>
            </p>
            <p className={css.details}>Weight: {product.weight}</p>
          </div>

          <div className={css.footer}>
            <Link href={`/products/${product.id}`} className={css.link}>
              View details
            </Link>

            <button
              className={css.deleteBtn}
              type="button"
              aria-label={`Delete product: ${product.name}`}
              onClick={() => handleDelete(product.id, product.name)}
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Removing..." : "Delete"}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};
