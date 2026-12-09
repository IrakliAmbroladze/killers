"use server";
import { createClient } from "@/utils/supabase/server";
import { Order } from "@/types";
import { revalidatePath } from "next/cache";

type NewItem = { product_id: string; quantity: number; unit: string };

export const addOrders = async (order: Partial<Order>, items: NewItem[]) => {
  const supabase = await createClient();

  const { error } = await supabase.rpc("add_order_with_items", {
    p_order: order,
    p_items: items,
  });

  if (error) {
    return { message: `❌ შეცდომა: ${error.message}` };
  }

  revalidatePath("/test");

  return {
    message: "✅ დამატება წარმატებით განხორციელდა",
    status: "OK",
  };
};
