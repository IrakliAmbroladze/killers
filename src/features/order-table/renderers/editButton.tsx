import type { ICellRendererParams } from "ag-grid-community";
import { MdEdit } from "react-icons/md";
import { OrderExtended } from "@/types";
import Modal from "@/components/ui/modal";
import { useState } from "react";
import { ItemsInput } from "@/components/ItemsInput";
import { normalizeOrder } from "../utils/normalize";
import { editOrder } from "@/lib";
import { useRouter } from "next/navigation";
import { ordersPathName } from "@/modules/orders/constants";

export const createEditButton = () => {
  return function ViewButton(props: ICellRendererParams<OrderExtended>) {
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const value = props?.value ?? "";
    const [item, setItem] = useState(value)
    const handleSave = async () => {
      const data = props.node.data;
      if (!data?.id) {
        throw new Error("Order id is absent");
      }

      const updatedOrder = normalizeOrder({ ...data, items: item });

      const { message, status } = await editOrder(updatedOrder, ordersPathName);
      alert(message);

      if (status === "OK") {
        router.refresh();
      }
    };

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
