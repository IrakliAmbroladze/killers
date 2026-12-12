"use server"
import { fetchSaleItems } from "./backend"
import { SaleItem } from "./types"

export const getSaleItemsAction = async (orderId: string) => fetchSaleItems(orderId)
export const updateSaleItemsAction = async (items: SaleItem[] | null) => {
  if (!items) return
  console.log("updateSaleItemsAction function", items)
}
