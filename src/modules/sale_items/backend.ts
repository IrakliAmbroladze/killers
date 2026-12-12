import "server-only"
import { createClient } from "@/utils/supabase/server"
import { SaleItem } from "./types"

export async function fetchSaleItems(orderId: string): Promise<SaleItem[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("sale_items")
    .select("id, product_id, quantity, unit, products(name)")
    .eq("order_id", orderId)
  if (error) throw error
  return data as unknown as SaleItem[]
}
