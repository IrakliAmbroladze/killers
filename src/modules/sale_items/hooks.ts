import { useState } from "react";
import { Product, SaleItem } from "./types";
import { getProductAction } from "./actions";

type Props = {
  items: SaleItem[];
  onChangeAction: (items: SaleItem[]) => void;
};

export const useSaleItemsFields = ({ items, onChangeAction }: Props) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const handleProductChange = async (productId: string) => {
    console.log({ productId });
    const product: Product | undefined = await getProductAction(productId);
    if (!product || !editingId) return;
    updateItem(editingId, {
      product_id: product.id,
      products: product,
    });
    setEditingId(null);
  };
  const updateItem = (id: string, updates: Partial<SaleItem>) => {
    onChangeAction(
      items.map((item: SaleItem) =>
        item.id === id ? { ...item, ...updates } : item,
      ),
    );
  };

  return { handleProductChange, updateItem, editingId, setEditingId };
};
