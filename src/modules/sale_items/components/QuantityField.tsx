export const QuantityField = ({
  value,
  handleChange,
}: {
  value: number;
  handleChange: (value: string) => void;
}) => {
  return (
    <input
      type="number"
      value={value}
      onChange={(e) => handleChange(e.target.value)}
      className="[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none p-2.5 text-xs font-semibold whitespace-nowrap bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg  w-10 text-center "
    />
  );
};
