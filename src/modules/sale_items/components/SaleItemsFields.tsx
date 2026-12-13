"use client";
import type { SaleItem } from "../types";

type Props = {
  items: SaleItem[];
  onChangeAction: (items: SaleItem[]) => void;
};

export function SaleItemsFields({ items, onChangeAction }: Props) {
  const updateQuantity = (id: string, quantity: number) =>
    onChangeAction(items.map((i) => (i.id === id ? { ...i, quantity } : i)));

  const updateUnit = (id: string, unit: string) =>
    onChangeAction(items.map((i) => (i.id === id ? { ...i, unit } : i)));

  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((i) => (
        <li key={i.id} className="flex gap-2 items-center justify-between">
          <div className="whitespace-nowrap">{i.products.name}</div>
          <input
            type="number"
            value={i.quantity}
            onChange={(e) => updateQuantity(i.id, Number(e.target.value))}
            className="px-4 py-2.5 text-xs font-semibold whitespace-nowrap bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg  w-32"
          />
          <select
            name="unit"
            onChange={(e) => updateUnit(i.id, e.target.value)}
            value={i.unit}
            required
            className="px-4 py-2.5 text-xs font-semibold whitespace-nowrap bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg  w-32"
          >
            <option value="" disabled hidden>
              ერთეული
            </option>
            <option>ცალი</option>
            <option>კგ</option>
            <option>გრამი</option>
            <option>ლიტრი</option>
          </select>
        </li>
      ))}
    </ul>
  );
}
