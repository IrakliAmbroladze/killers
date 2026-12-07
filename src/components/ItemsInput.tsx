import { useEffect, useRef, useState } from "react";
import { itemsService, itemsProduct } from "@/constants";
import { PenLine } from "lucide-react";

type ItemsInputProps = {
  handleInputChange: (value: string) => void;
};

export const ItemsInput = ({ handleInputChange }: ItemsInputProps) => {
  const [inputValue, setInputValue] = useState("");
  const [unitValue, setUnitValue] = useState("");
  const [isItemsDropdown, setIsItemsDropdown] = useState(true);
  const itemsRef = useRef<HTMLInputElement | null>(null);
  const [newItem, setNewItem] = useState<"service" | "product">("service");
  const [items, setItems] = useState<string[]>([]);
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    handleInputChange(e.target.value);
    setInputValue(e.target.value);
  };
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
          value={inputValue}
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
          value={inputValue}
          onChange={handleChange}
          required
          className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 placeholder:text-zinc-400 transition-all"
        />
      )}
      <div className="flex items-center gap-2 w-full">
        <input type="number" className="px-4 py-2.5 text-xs font-semibold whitespace-nowrap bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg  w-16  " />
        <select
          name="unit"
          onChange={(e) => setUnitValue(e.target.value)}
          value={unitValue}
          required
          className="px-4 py-2.5 text-xs font-semibold whitespace-nowrap bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg  w-32"
        >
          <option value="" disabled hidden>
            ერთეული
          </option>
          <option>
            ცალი
          </option>
          <option>
            კგ
          </option>
          <option>
            გრამი
          </option>
          <option value="litre">
            ლიტრი
          </option>
        </select>
        <button
          type="button"
          onClick={() => {
            handleInputChange("");
            setInputValue("");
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
