import "server-only";
import { createClient } from "@/utils/supabase/server";
import { SaleItem } from "./types";
import { revalidatePath } from "next/cache";
import { ordersPathName } from "@/app/protected/orders/constants/ordersPathName";

export async function fetchSaleItems(orderId: string): Promise<SaleItem[]> {
  if (!orderId) return [];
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
  const sale_items_ids = await supabase
    .from("sale_items")
    .select("id")
    .eq("order_id", orderId);
  if (sale_items_ids.error) throw sale_items_ids.error;
  const sale_items_ids_mapped = sale_items_ids.data.map(
    (object_of_id) => object_of_id.id,
  );
  const new_items_ids = items.map((item) => item.id);
  const results = await Promise.all([
    ...items.map(({ id, product_id, quantity, unit }) => {
      if (sale_items_ids_mapped.includes(id)) {
        return supabase
          .from("sale_items")
          .update({ product_id, quantity, unit })
          .eq("id", id)
          .eq("order_id", orderId);
      } else {
        return supabase
          .from("sale_items")
          .insert({ id, order_id: orderId, product_id, quantity, unit });
      }
    }),
    ...sale_items_ids_mapped.map((id) => {
      if (!new_items_ids.includes(id)) {
        return supabase.from("sale_items").delete().eq("id", id);
      } else {
        return { error: null };
      }
    }),
  ]);
  const failed = results.find((r) => r.error);
  revalidatePath(ordersPathName);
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
