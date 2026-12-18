"use client";
import { use, useState } from "react";
import type { SaleItem } from "../types";
import { SaleItemsFields } from "./SaleItemsFields";

export function SaleItemsList({
  promise,
  onChangeAction,
  orderId,
}: {
  orderId: string;
  promise: Promise<SaleItem[]>;
  onChangeAction: (items: SaleItem[]) => void;
}) {
  const [items, setItems] = useState<SaleItem[]>(use(promise));
  const handleChange = (newItems: SaleItem[]) => {
    setItems(newItems);
    onChangeAction(newItems);
  };
  return (
    <SaleItemsFields
      items={items}
      onChangeAction={handleChange}
      orderId={orderId}
    />
  );
}
