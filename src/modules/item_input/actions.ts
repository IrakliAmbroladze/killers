"use server";
import { fetchProducts } from "./backend";

export const getProducts = async (category?: string) => {
  return await fetchProducts(category);
};
