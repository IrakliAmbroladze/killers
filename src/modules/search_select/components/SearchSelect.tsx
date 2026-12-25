"use client";

import { useEffect, useState } from "react";

export const SearchSelect = ({
  list,
}: {
  list: Array<{ [key: string]: string }>;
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
      <input
        type="text"
        className="border dark:border-white p-2 rounded-lg dark:text-white w-full"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onFocus={() => setShowModal(true)}
        onBlur={() => setShowModal(false)}
      />
      {showModal && (
        <ul className="dark:text-white border dark:border-white mt-2 rounded-sm absolute left-0 right-0 bg-black ">
          {filteredList.length &&
            filteredList.map((item) => (
              <li
                key={item.key}
                className=" hover:bg-white hover:cursor-pointer hover:text-black"
                onMouseDown={() => setInputValue(item.value)}
              >
                {item.value}
              </li>
            ))}
        </ul>
      )}
    </div>
  );
};
