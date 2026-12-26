"use client";
import { MdFormatClear } from "react-icons/md";
import { useEffect, useState } from "react";

type SelectOption = { key: string; value: string };
type SelectProps = SelectOption | null;

type SearchSelectProps = {
  list: ReadonlyArray<SelectOption>;
  handleSelectAction: (selection: SelectProps) => void;
};

export const SearchSelect = ({
  list,
  handleSelectAction,
}: SearchSelectProps) => {
  const [inputValue, setInputValue] = useState("");
  const [filteredList, setFilteredList] = useState(list);
  const [showModal, setShowModal] = useState(false);
  useEffect(() => {
    if (!inputValue) {
      setFilteredList(list);
    } else {
      setFilteredList(list.filter((item) => item.value.includes(inputValue)));
    }
  }, [inputValue, list]);
  return (
    <div className="relative w-full">
      <MdFormatClear
        className="absolute bottom-0 right-2 top-0 my-auto dark:text-white cursor-pointer"
        onClick={() => {
          setInputValue("");
          handleSelectAction(null);
        }}
      />
      <input
        type="text"
        className={`border dark:border-white p-2 rounded-lg w-full text-sm ${
          !filteredList.length ? "bg-red-600 text-white" : "dark:text-white"
        }`}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onFocus={() => setShowModal(true)}
        onBlur={() => setShowModal(false)}
      />
      {showModal && filteredList.length ? (
        <ul className="dark:text-white border dark:border-white mt-2 rounded-sm absolute left-0 right-0 bg-white dark:bg-black text-sm max-h-56 overflow-auto">
          {filteredList.map((item) => (
            <li
              key={item.key}
              className=" hover:bg-gray-300 hover:cursor-pointer hover:text-black text-left px-2.5 py-1"
              onMouseDown={() => {
                setInputValue(item.value);
                handleSelectAction({
                  key: item.key,
                  value: item.value,
                });
              }}
            >
              {item.value}
            </li>
          ))}
        </ul>
      ) : (
        ""
      )}
    </div>
  );
};
