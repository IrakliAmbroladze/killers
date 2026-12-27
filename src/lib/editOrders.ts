"use server";
import { createClient } from "@/utils/supabase/server";
import { Order } from "@/types";
import { revalidatePath } from "next/cache";

export const editOrders = async (
  updatedOrders: (Partial<Order> & Pick<Order, "id">)[],
  revalidatePathName: string | null = null,
): Promise<{ failed: { id: string; message: string }[] }> => {
  const supabase = await createClient();

  const results = await Promise.all(
    updatedOrders.map(async (order) => {
      const { data, error } = await supabase
        .from("orders")
        .update(order)
        .eq("id", order.id)
        .select("id");
      if (error) return { id: order.id, message: error.message };
      if (data.length === 0) {
        return { id: order.id, message: "შეკვეთა ვერ მოიძებნა" };
      }
      return null;
    }),
  );
  const failed = results.filter((r) => r !== null);

  // Revalidating reloads the table, which would discard the edits that failed to save.
  if (revalidatePathName && failed.length === 0) {
    revalidatePath(revalidatePathName);
  }

  return { failed };
};
