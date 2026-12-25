export const SearchSelect = ({
  list,
}: {
  list: Array<{ [key: string]: string }>;
}) => {
  return (
    <ul className="dark:text-white">
      {list.map((item) => (
        <li key={item.key}>{item.value}</li>
      ))}
    </ul>
  );
};
