import "server-only";
import { createClient } from "@/utils/supabase/server";

export const fetchProducts = async (category?: string) => {
  const supabase = await createClient();

  if (category) {
    const { data, error } = await supabase
      .from("products")
      .select("*, product_categories!inner(categories!inner(name))")
      .eq("product_categories.categories.name", category);
    if (error) throw error;
    return data;
  }

  const { data, error } = await supabase.from("products").select("*");
  if (error) throw error;
  return data;
};
