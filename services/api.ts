import axios from "axios";
import { Product, Comment } from "@/types/type";

const BASE_URL = "http://localhost:5000";

export const getProducts = async (): Promise<Product[]> => {
  const response = await axios.get<Product[]>(`${BASE_URL}/products`);
  return response.data;
};

export const findProductByID = async (id: string): Promise<Product> => { 
  const response = await axios.get<Product>(`${BASE_URL}/products/${id}`);
  return response.data;
};

export const deleteProduct = async (id: string): Promise<void> => { 
  await axios.delete(`${BASE_URL}/products/${id}`);
};

export const createProduct = async (data: Omit<Product, 'id'>): Promise<Product> => { 
  const response = await axios.post<Product>(`${BASE_URL}/products`, data);
  return response.data;
};

export const editProduct = async (id: string, data: Partial<Product>): Promise<Product> => {
  const response = await axios.patch<Product>(`${BASE_URL}/products/${id}`, data);
  return response.data;
};

export const getProductComments = async (productId: string): Promise<Comment[]> => {
  const response = await axios.get<Comment[]>(`${BASE_URL}/comments?productId=${productId}`);
  return response.data;
};

export const addComment = async (data: Omit<Comment, 'id'>): Promise<Comment> => {
  const response = await axios.post<Comment>(`${BASE_URL}/comments`, data);
  return response.data;
};

export const deleteComment = async (commentId: string): Promise<void> => {
  await axios.delete(`${BASE_URL}/comments/${commentId}`);
};