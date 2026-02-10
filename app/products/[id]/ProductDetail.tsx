"use client";
import { useParams } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  findProductByID,
  getProductComments,
  addComment,
  deleteComment,
} from "@/services/api";
import Image from "next/image";
import css from "./ProductDetail.module.css";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();

  const { data: product } = useQuery({
    queryKey: ["product", id],
    queryFn: () => findProductByID(id),
  });
  const { data: comments = [] } = useQuery({
    queryKey: ["comments", id],
    queryFn: () => getProductComments(id),
  });

  const addMutation = useMutation({
    mutationFn: (text: string) =>
      addComment({
        productId: id,
        description: text,
        date: new Date().toLocaleString(),
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["comments", id] }),
  });

  const delMutation = useMutation({
    mutationFn: (cId: string) => deleteComment(cId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["comments", id] }),
  });

  if (!product) return null;

  return (
    <div className={css.container}>
      <h1>{product.name}</h1>
      <Image
        src={product.imageUrl}
        alt={product.name}
        width={200}
        height={200}
      />
      <p>
        Count: {product.count} | Weight: {product.weight}
      </p>

      <h3>Comments</h3>
      <button
        onClick={() => {
          const text = prompt("Your comment:");
          if (text) addMutation.mutate(text);
        }}
      >
        Add Comment
      </button>

      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            {c.description}{" "}
            <button onClick={() => delMutation.mutate(c.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
