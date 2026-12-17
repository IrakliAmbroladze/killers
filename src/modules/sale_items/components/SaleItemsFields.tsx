"use client";
import type { SaleItem } from "../types";
// import Modal from "@/components/ui/modal";
import { useSaleItemsFields } from "../hooks";
import { ProductField } from "./ProductField";
import { QuantityField } from "./QuantityField";
import { UnitField } from "./UnitField";
import { ItemsInput } from "@/modules/item_input";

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
            {editingId === i.id ? (
              <ItemsInput handleInputChange={handleProductChange} />
            ) : (
              <ProductField
                sku={i.product_id.slice(-4)}
                name={i.products.name}
                handleEditBtnClick={() => {
                  setEditingId(i.id);
                }}
              />
            )}
            <QuantityField
              value={i.quantity}
              handleChange={(value) =>
                updateItem(i.id, { quantity: Number(value) })
              }
            />
            <UnitField
              value={i.unit}
              handleChange={(value) => updateItem(i.id, { unit: value })}
            />
          </li>
        ))}
      </ul>
      <button>add new sale item</button>
      {/* <Modal isOpen={editingId !== null} onClose={() => setEditingId(null)}> */}
      {/*   <ItemsInput handleInputChange={handleProductChange} /> */}
      {/* </Modal> */}
    </>
  );
}
