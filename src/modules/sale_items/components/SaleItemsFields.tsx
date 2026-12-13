"use client";
import type { SaleItem } from "../types";
import Modal from "@/components/ui/modal";
import { ItemsInput } from "@/components/ItemsInput";
import { useSaleItemsFields } from "../hooks";
import { ProductField } from "./ProductField";
import { QuantityField } from "./QuantityField";

type Props = {
  items: SaleItem[];
  onChangeAction: (items: SaleItem[]) => void;
};

export function SaleItemsFields({ items, onChangeAction }: Props) {
  const { handleProductChange, updateItem, editingId, setEditingId } =
    useSaleItemsFields({
      items,
      onChangeAction,
    });
  return (
    <>
      <ul>
        {items.map((i) => (
          <li
            key={i.id}
            className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-2.5 items-center place-items-end my-2.5 border-b border-dashed p-1.5 "
          >
            <ProductField
              sku={i.product_id.slice(-4)}
              name={i.products.name}
              handleEditBtnClick={() => {
                setEditingId(i.id);
              }}
            />
            <QuantityField
              value={i.quantity}
              handleChange={(value) =>
                updateItem(i.id, { quantity: Number(value) })
              }
            />
            <select
              name="unit"
              onChange={(e) => updateItem(i.id, { unit: e.target.value })}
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
        <ItemsInput handleInputChange={handleProductChange} />
      </Modal>
    </>
  );
}
