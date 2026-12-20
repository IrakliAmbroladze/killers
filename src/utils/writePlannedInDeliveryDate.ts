import { Sheets_Invoice } from "@/types/invoices";

export const writePlannedInDeliveryDate = (order: Sheets_Invoice) => {
  let newOrderContent = {};
  if (order.delivery_date === "") {
    newOrderContent = { ...order, delivery_date: "planned" };
  } else if (order.delivery_date === "planned") {
    newOrderContent = { ...order, delivery_date: "" };
    console.log(newOrderContent);
  }
};
