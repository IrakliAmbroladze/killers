"use server";
import { fetchProduct, fetchSaleItems, updateSaleItems } from "./backend";
import { SaleItem } from "./types";

export const getSaleItemsAction = async (orderId: string) =>
  fetchSaleItems(orderId);
export const updateSaleItemsAction = async (
  orderId: string,
  items: SaleItem[] | null,
) => {
  if (!items) return;
  await updateSaleItems(orderId, items);
};

export const getProductAction = async (productId: string) => {
  if (!productId) return;
  return await fetchProduct(productId);
};
