import { ChangeEvent, Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { itemsService, itemsProduct } from "@/constants";
import { PenLine } from "lucide-react";
import { Order } from "@/modules/orders/types";

type ItemsInputProps = {
  handleChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  formData: Partial<Order>;
  setFormData: Dispatch<SetStateAction<Partial<Order>>>;
};

export const ItemsInput = ({ handleChange, formData, setFormData }: ItemsInputProps) => {
  const [isItemsDropdown, setIsItemsDropdown] = useState(true);
  const itemsRef = useRef<HTMLInputElement | null>(null);
  const [newItem, setNewItem] = useState<"service" | "product">("service");
  const [items, setItems] = useState<string[]>([]);
  useEffect(() => {
    if (newItem === "service") {
      setItems(itemsService);
    } else {
      setItems(itemsProduct);
    }
  }, [newItem]);
  useEffect(() => {
    if (!isItemsDropdown) {
      itemsRef.current?.focus();
    }
  }, [isItemsDropdown]);
  return (
    <div className="flex flex-col lg:flex-row items-center gap-2">
      {isItemsDropdown ? (
        <select
          name="items"
          onChange={handleChange}
          value={formData.items ?? ""}
          required
          className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 transition-all cursor-pointer"
        >
          <option value="" disabled hidden>
            items
          </option>
          {items.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      ) : (
        <input
          ref={itemsRef}
          name="items"
          placeholder="items"
          value={formData.items ?? ""}
          onChange={handleChange}
          required
          className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 placeholder:text-zinc-400 transition-all"
        />
      )}
      <div className="flex items-center gap-2 w-full">
        <button
          type="button"
          onClick={() => {
            setFormData((prev) => ({ ...prev, items: "" }));
            setIsItemsDropdown(true);
            setNewItem((prev) => (prev === "service" ? "product" : "service"));
          }}
          className="px-4 py-2.5 text-xs font-semibold whitespace-nowrap bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg transition-all active:scale-95 cursor-pointer min-w-28 flex-1"
        >
          {newItem === "service" ? "სერვისი" : "პროდუქტი"}
        </button>
        <button
          type="button"
          onClick={() => setIsItemsDropdown(false)}
          className="px-4 py-2.5 text-xs font-semibold whitespace-nowrap bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg transition-all active:scale-95 cursor-pointer"
        >
          <PenLine size={16} />
        </button>
      </div>
    </div>
  );
};
