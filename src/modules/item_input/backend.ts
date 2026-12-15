import "server-only";
import { createClient } from "@/utils/supabase/server";

export const fetchProducts = async (category?: string) => {
  const supabase = await createClient();

  const select = category
    ? "*, product_categories!inner(categories!inner(name))"
    : "*";

  let query = supabase.from("products").select(select);

  if (category) {
    query = query.eq("product_categories.categories.name", category);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
};
