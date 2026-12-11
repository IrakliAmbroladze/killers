"use server"
import { fetchSaleItems } from "./backend"

export const getSaleItemsAction = async (orderId: string) => fetchSaleItems(orderId)
