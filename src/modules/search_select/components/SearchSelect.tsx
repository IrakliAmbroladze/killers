"use client";
import { VscClearAll } from "react-icons/vsc";
import { useEffect, useState } from "react";

export const SearchSelect = ({
  list,
  handleSelectAction,
}: {
  list: Array<{ [key: string]: string }>;
  handleSelectAction: ({ key, value }: { key: string; value: string }) => void;
}) => {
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
    <div className="relative">
      <VscClearAll
        className="absolute bottom-0 right-2 top-0 my-auto dark:text-white cursor-pointer"
        onClick={() => {
          setInputValue("");
        }}
      />
      <input
        type="text"
        className="border dark:border-white p-2 rounded-lg dark:text-white w-full text-sm"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onFocus={() => setShowModal(true)}
        onBlur={() => setShowModal(false)}
      />
      {showModal && (
        <ul className="dark:text-white border dark:border-white mt-2 rounded-sm absolute left-0 right-0 bg-white dark:bg-black text-sm">
          {filteredList.length &&
            filteredList.map((item) => (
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
      )}
    </div>
  );
};
