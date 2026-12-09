"use server";
import { createClient } from "@/utils/supabase/server";
import { Order } from "@/types";
import { revalidatePath } from "next/cache";

type NewItem = { product_id: string; quantity: number; unit: string };
type NewOrder = Omit<Partial<Order>, "items"> & { items: NewItem[] };

export const addOrders = async (newOrders: NewOrder[]) => {
  console.log({ newOrders });
  console.log(newOrders[0].items);

  const supabase = await createClient();

  const { error } = await supabase.rpc("add_orders_with_items", {
    p_orders: newOrders,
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
