import type { ICellRendererParams } from "ag-grid-community";
import { useOrderModal } from "@/hooks/useOrderModal";
import { MdEdit } from "react-icons/md";
import { OrderExtended } from "@/types";

export const createEditButton = () => {
  return function ViewButton(props: ICellRendererParams<OrderExtended>) {
    const { openOrder } = useOrderModal();
    const value = props?.value ?? "";
    const handleView = (orderId: string) => {
      openOrder(orderId);
    };

    return (
      <>
        <button
          className="cursor-pointer"
          onClick={() => {
            console.log({ props });
            if (props.data?.id) handleView(props.data.id);
          }}
        >
          <MdEdit />
        </button>
        <span>{value}</span>
      </>
    );
  };
};
