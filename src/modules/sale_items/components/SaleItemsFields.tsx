"use client";
import type { SaleItem } from "../types";

type Props = {
  items: SaleItem[];
  onChangeAction: (items: SaleItem[]) => void;
};

export function SaleItemsFields({ items, onChangeAction }: Props) {
  const updateQuantity = (id: string, quantity: number) =>
    onChangeAction(items.map((i) => (i.id === id ? { ...i, quantity } : i)));

  return (
    <ul>
      {items.map((i) => (
        <li key={i.id}>
          {i.products.name}
          <input
            type="number"
            value={i.quantity}
            onChange={(e) => updateQuantity(i.id, Number(e.target.value))}
          />
          {i.unit}
        </li>
      ))}
    </ul>
  );
}
