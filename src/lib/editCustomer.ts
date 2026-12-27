"use server";
import { createClient } from "@/utils/supabase/server";
import { Customer } from "@/types";

// Pass only the changed fields, so stale values don't overwrite newer data
export const editCustomer = async (
  id: string,
  changes: Partial<Omit<Customer, "id">>,
) => {
  const supabase = await createClient();

  const { error } = await supabase
    .from("customers")
    .update(changes)
    .eq("id", id);
  if (error) {
    return { message: `❌ შეცდომა: ${error.message}` };
  }
  return {
    message: "✅ ოპერაცია წარმატებით განხორციელდა",
    status: "OK",
  };
};
