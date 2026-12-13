"use client";
import { MdEdit } from "react-icons/md";
import type { Product, SaleItem } from "../types";
import { useState } from "react";
import Modal from "@/components/ui/modal";
import { ItemsInput } from "@/components/ItemsInput";
import { getProductAction } from "../actions";

type Props = {
  items: SaleItem[];
  onChangeAction: (items: SaleItem[]) => void;
};

export function SaleItemsFields({ items, onChangeAction }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);

  const updateProduct = (id: string, product: Product): void => {
    onChangeAction(
      items.map((i) =>
        i.id === id ? { ...i, product_id: product.id, products: product } : i,
      ),
    );
  };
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
                {i.product_id.slice(-4)}: {i.products.name}
              </p>
              <button
                className="cursor-pointer"
                onClick={() => {
                  setEditingId(i.id);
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
      <Modal isOpen={editingId !== null} onClose={() => setEditingId(null)}>
        <ItemsInput
          handleInputChange={async (productId) => {
            const product: Product | undefined =
              await getProductAction(productId);
            if (!product || !editingId) return;
            updateProduct(editingId, product);
            setEditingId(null);
          }}
        />
      </Modal>
    </>
  );
}
