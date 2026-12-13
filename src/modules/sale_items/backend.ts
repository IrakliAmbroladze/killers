import "server-only";
import { createClient } from "@/utils/supabase/server";
import { SaleItem } from "./types";

export async function fetchSaleItems(orderId: string): Promise<SaleItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("sale_items")
    .select("id, product_id, quantity, unit, products(id,name)")
    .eq("order_id", orderId);
  if (error) throw error;
  return data as unknown as SaleItem[];
}

export async function updateSaleItems(
  orderId: string,
  items: Pick<SaleItem, "id" | "product_id" | "quantity" | "unit">[],
): Promise<void> {
  const supabase = await createClient();
  const results = await Promise.all(
    items.map(({ id, product_id, quantity, unit }) =>
      supabase
        .from("sale_items")
        .update({ product_id, quantity, unit })
        .eq("id", id)
        .eq("order_id", orderId),
    ),
  );
  const failed = results.find((r) => r.error);
  if (failed?.error) throw failed.error;
}

export async function fetchProduct(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, name")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}
