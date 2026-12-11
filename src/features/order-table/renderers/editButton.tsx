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
import { getSaleItemsAction } from "@/modules/sale_items/actions";
import { SaleItem } from "@/modules/sale_items";

export const createEditButton = () => {
  return function ViewButton(props: ICellRendererParams<OrderExtended>) {
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const value = props?.value ?? "";
    const [item, setItem] = useState("");
    const [saleItems, setSaleItems] = useState<SaleItem[]>([])
    const disableSaveBtn = !item.length || isLoading;
    const handleSave = async () => {
      setIsLoading(true);
      const data = props.node.data;
      if (!data?.id) {
        throw new Error("Order id is absent");
      }

      const updatedOrder = normalizeOrder({ ...data, items: [item] });

      const { message, status } = await editOrder(updatedOrder, ordersPathName);
      if (status === "OK") {
        router.refresh();
        setIsModalOpen(false);
        setIsLoading(false);
        setItem("");
      }
      alert(message);
    };

    return (
      <>
        <button className="cursor-pointer" onClick={async () => {
          setIsModalOpen(true)
          setSaleItems(await getSaleItemsAction(props.data!.id))

        }}>
          <MdEdit />
        </button>
        <span>{value}</span>
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          {/* <SaleItems orderId="Some id" /> */}
          <ul>
            {saleItems.map((i) => (
              <li key={i.id}>{i.products.name}: {i.quantity} {i.unit}</li>
            ))}
          </ul>
          <ItemsInput
            handleInputChange={(value: string) => {
              setItem(value);
            }}
          />
          <div className="flex justify-center m-2">
            <button
              disabled={disableSaveBtn}
              className="px-4 py-2.5 text-xs font-semibold whitespace-nowrap bg-green-100 enabled:hover:bg-green-200 dark:bg-green-800 dark:enabled:hover:bg-green-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg transition-all enabled:active:scale-95 enabled:cursor-pointer disabled:bg-zinc-200 disabled:text-zinc-400 disabled:border-zinc-200 disabled:cursor-not-allowed dark:disabled:bg-zinc-800 dark:disabled:text-zinc-500 dark:disabled:border-zinc-800 min-w-28"
              onClick={handleSave}
            >
              {isLoading ? "იტვირთება ..." : "ცვლილების შენახვა"}
            </button>
          </div>
        </Modal>
      </>
    );
  };
};
