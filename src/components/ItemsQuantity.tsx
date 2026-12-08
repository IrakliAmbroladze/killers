import { useEffect, useState } from "react";

type ItemsQuantityProps = {
  handleChange: ({
    quantity,
    unit,
  }: {
    quantity: number;
    unit: string;
  }) => void;
};
export const ItemsQuantity = ({ handleChange }: ItemsQuantityProps) => {
  const [quantity, setQuantity] = useState(0);
  const [unitValue, setUnitValue] = useState("");
  useEffect(() => {
    handleChange({ quantity, unit: unitValue });
  }, [quantity, unitValue]);
  return (
    <div className="flex gap-2.5">
      <label className="flex gap-2.5 items-center">
        <span className="text-zinc-700 dark:text-zinc-300 ">რაოდენობა</span>
        <input
          type="number"
          placeholder="quantity"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none px-4 py-2.5 text-xs font-semibold whitespace-nowrap bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg  w-16  "
        />
      </label>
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
        <option>ცალი</option>
        <option>კგ</option>
        <option>გრამი</option>
        <option>ლიტრი</option>
      </select>
    </div>
  );
};
