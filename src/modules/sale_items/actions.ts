"use server";
import { fetchSaleItems, updateSaleItems } from "./backend";
import { SaleItem } from "./types";

export const getSaleItemsAction = async (orderId: string) =>
  fetchSaleItems(orderId);
export const updateSaleItemsAction = async (
  orderId: string,
  items: SaleItem[] | null,
) => {
  if (!items) return;
  updateSaleItems(orderId, items);
};
