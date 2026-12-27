// lib/actions.ts
"use server";

import { createClient } from "@/utils/supabase/server";
import type { Customer } from "@/types";

export async function insertCustomer(prevState: unknown, formData: FormData) {
  const newCustomer: Customer = {
    id: formData.get("id") as string,
    name: formData.get("name") as string,
    description: (formData.get("description") as string) ?? "",
    source: formData.get("source") as string,
    source_comment: (formData.get("source_comment") as string) || null,
    address: (formData.get("address") as string)?.trim() || null,
    phone: (formData.get("phone") as string)?.trim() || null,
    email: (formData.get("email") as string)?.trim() || null,
  };
  if (newCustomer.source === "other" && !newCustomer.source_comment) {
    return { message: "გთხოვთ მიუთითოთ წყარო", success: false };
  }
  const supabase = await createClient();
  const { error } = await supabase.from("customers").insert([newCustomer]);

  if (error) {
    return { message: `❌ შეცდომა: ${error.message}` };
  }

  return {
    message: "✅ მომხმარებელი წარმატებით დაემატა",
    success: true,
  };
}
