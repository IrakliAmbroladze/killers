import type { ICellRendererParams } from "ag-grid-community";
import { MdEdit } from "react-icons/md";
import { OrderExtended } from "@/types";
import Modal from "@/components/ui/modal";
import { useState } from "react";
import { ItemsInput } from "@/components/ItemsInput";

export const createEditButton = () => {
  return function ViewButton(props: ICellRendererParams<OrderExtended>) {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const value = props?.value ?? "";
    const [item, setItem] = useState(value)
    const handleSave = () => {
      console.log(item)
    }

    return (
      <>
        <button
          className="cursor-pointer"
          onClick={() => {
            setIsModalOpen(true);
          }}
        >
          <MdEdit />
        </button>
        <span>{value}</span>
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <ItemsInput
            handleInputChange={(value: string) => {
              setItem(value)
            }}
          />
          <button className="p-2 border" onClick={handleSave}>ცვლილების შენახვა</button>
        </Modal>
      </>
    );
  };
};
