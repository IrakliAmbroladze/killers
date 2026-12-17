"use client";
import type { SaleItem } from "../types";
import { useSaleItemsFields } from "../hooks";
import { ListItem } from "./ListItem";

type Props = {
  items: SaleItem[];
  onChangeAction: (items: SaleItem[]) => void;
  orderId: string;
};

export function SaleItemsFields({ items, onChangeAction }: Props) {
  const {
    deleteItem,
    handleProductChange,
    updateItem,
    editingId,
    setEditingId,
  } = useSaleItemsFields({
    items,
    onChangeAction,
  });
  const handleClick = () => {
    onChangeAction([
      ...items,
      {
        id: crypto.randomUUID(),
        product_id: "4862014502",
        products: {
          id: "4862014502",
          name: "დეზინსექცია",
        },
        quantity: 1,
        unit: "ცალი",
      },
    ]);
  };
  console.log({ items });
  return (
    <>
      <ul>
        {items.map((i) => (
          <ListItem
            key={i.id}
            {...{
              i,
              editingId,
              setEditingId,
              handleProductChange,
              updateItem,
              deleteItem,
            }}
          />
        ))}
      </ul>
      <button
        className="cursor-pointer hover:underline text-sm "
        onClick={handleClick}
      >
        + დამატება
      </button>
    </>
  );
}
