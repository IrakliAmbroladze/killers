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
  const { handleProductChange, updateItem, editingId, setEditingId } =
    useSaleItemsFields({
      items,
      onChangeAction,
    });
  const handleClick = () => {
    onChangeAction([
      ...items,
      {
        id: crypto.randomUUID(),
        product_id: "4862014110",
        products: {
          id: "4862014110",
          name: "ვირთხის ხაფანგი",
        },
        quantity: 2,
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
            {...{ i, editingId, setEditingId, handleProductChange, updateItem }}
          />
        ))}
      </ul>
      <button onClick={handleClick}>add new sale item</button>
    </>
  );
}
