"use client";
import { MdEdit } from "react-icons/md";
import type { SaleItem } from "../types";
import { useState } from "react";
import Modal from "@/components/ui/modal";
import { ItemsInput } from "@/components/ItemsInput";

type Props = {
  items: SaleItem[];
  onChangeAction: (items: SaleItem[]) => void;
};

export function SaleItemsFields({ items, onChangeAction }: Props) {
  const [editProduct, setEditProduct] = useState(false);
  const updateQuantity = (id: string, quantity: number) =>
    onChangeAction(items.map((i) => (i.id === id ? { ...i, quantity } : i)));

  const updateUnit = (id: string, unit: string) =>
    onChangeAction(items.map((i) => (i.id === id ? { ...i, unit } : i)));

  return (
    <>
      <ul>
        {items.map((i) => (
          <li
            key={i.id}
            className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-2.5 items-center place-items-end my-2.5 border-b border-dashed p-1.5 "
          >
            <div className="justify-self-start min-w-0 w-full flex justify-between">
              <p className="overflow-auto text-sm">
                {i.products.id.slice(-4)}: {i.products.name}
              </p>
              <button
                className="cursor-pointer"
                onClick={() => {
                  setEditProduct(true);
                }}
              >
                <MdEdit />
              </button>
            </div>
            <input
              type="number"
              value={i.quantity}
              onChange={(e) => updateQuantity(i.id, Number(e.target.value))}
              className="px-4 py-2.5 text-xs font-semibold whitespace-nowrap bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg  w-18"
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
      <Modal isOpen={editProduct} onClose={() => setEditProduct(false)}>
        <ItemsInput
          handleInputChange={(value: string) => {
            console.log(value);
          }}
        />
        <div>edit product</div>
      </Modal>
    </>
  );
}
