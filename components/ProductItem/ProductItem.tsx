"use client";
import Image from "next/image";
import Link from "next/link";
import { type Product } from "@/types/type";
import css from "./ProductItem.module.css";

type Props = {
  item: Product;
  onDelete: (id: string, name: string) => void;
  isDeleting: boolean;
};

const ProductItem = ({ item, onDelete, isDeleting }: Props) => {
  return (
    <li className={css.card}>
      <div className={css.imageWrapper}>
        <Image
          width={200}
          height={200}
          src={item.imageUrl}
          alt={item.name}
          className={css.image}
        />
      </div>

      <div className={css.content}>
        <h3 className={css.name}>{item.name}</h3>

        <div className={css.details}>
          <span>
            Count: <strong>{item.count}</strong>
          </span>
          <span>Weight: {item.weight}</span>
        </div>

        <div className={css.actions}>
          <Link href={`/products/${item.id}`} className={css.viewLink}>
            View details
          </Link>

          <button
            onClick={() => onDelete(item.id, item.name)}
            disabled={isDeleting}
            className={css.deleteBtn}
          >
            {isDeleting ? "..." : "Delete"}
          </button>
        </div>
      </div>
    </li>
  );
};

export default ProductItem;
