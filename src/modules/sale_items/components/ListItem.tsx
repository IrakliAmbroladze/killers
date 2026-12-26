import { ItemsInput } from "@/modules/item_input";
import { SaleItem } from "../types";
import { ProductField } from "./ProductField";
import { QuantityField } from "./QuantityField";
import { UnitField } from "./UnitField";
import { IoTrashBinOutline } from "react-icons/io5";

export const ListItem = ({
  i,
  editingId,
  setEditingId,
  handleProductChange,
  updateItem,
  deleteItem,
}: {
  i: SaleItem;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
  handleProductChange: (id: string) => void;
  updateItem: (id: string, updates: Partial<SaleItem>) => void;
  deleteItem: (id: string) => void;
}) => {
  return (
    <li className="grid grid-cols-1 gap-2.5 items-center place-items-end my-2.5 border-b border-dashed p-1.5 ">
      {editingId === i.id ? (
        <div className="flex gap-2 justify-self-start w-full">
          <button onClick={() => setEditingId(null)}>x</button>
          <ItemsInput handleInputChange={handleProductChange} />
        </div>
      ) : (
        <ProductField
          sku={i.product_id.slice(-4)}
          name={i.products.name}
          handleEditBtnClick={() => {
            setEditingId(i.id);
          }}
        />
      )}
      <div className="flex gap-2">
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
        <button className="cursor-pointer" onClick={() => deleteItem(i.id)}>
          <IoTrashBinOutline />
        </button>
      </div>
    </li>
  );
};
