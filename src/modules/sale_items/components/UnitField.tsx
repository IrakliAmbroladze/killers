export const UnitField = ({
  value,
  handleChange,
}: {
  value: string;
  handleChange: (value: string) => void;
}) => {
  return (
    <select
      name="unit"
      onChange={(e) => handleChange(e.target.value)}
      value={value}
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
  );
};
