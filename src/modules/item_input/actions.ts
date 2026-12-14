"use server";
import { fetchProducts } from "./backend";

export const getProducts = async () => {
  return await fetchProducts();
};
