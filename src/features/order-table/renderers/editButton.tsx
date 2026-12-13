import type { ICellRendererParams } from "ag-grid-community";
import { MdEdit } from "react-icons/md";
import { OrderExtended } from "@/types";
import Modal from "@/components/ui/modal";
import { useState } from "react";
import { ItemsInput } from "@/components/ItemsInput";
import {
  SaleItem,
  SaleItems,
  updateSaleItemsAction,
} from "@/modules/sale_items";
import { useRouter } from "next/navigation";

export const createEditButton = () => {
  return function ViewButton(props: ICellRendererParams<OrderExtended>) {
    const router = useRouter();
    const orderId = props.data!.id;
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const value = props?.value ?? "";
    const [item, setItem] = useState("");
    const disableSaveBtn = !item.length || isLoading;
    const [changedItems, setChangedItems] = useState<SaleItem[] | null>(null);
    const handleItemsSave = async () => {
      if (!changedItems) return;
      setIsLoading(true);
      await updateSaleItemsAction(orderId, changedItems);
      setIsLoading(false);
      setIsModalOpen(false);
      router.refresh();
    };
    const handleItemsChange = (newItems: SaleItem[]) => {
      console.log("new items", newItems);
      setChangedItems(newItems);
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
          <SaleItems orderId={orderId} onChangeAction={handleItemsChange} />
          <ItemsInput
            handleInputChange={(value: string) => {
              setItem(value);
            }}
          />
          <div className="flex justify-center m-2">
            <button
              disabled={disableSaveBtn}
              className="px-4 py-2.5 text-xs font-semibold whitespace-nowrap bg-green-100 enabled:hover:bg-green-200 dark:bg-green-800 dark:enabled:hover:bg-green-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg transition-all enabled:active:scale-95 enabled:cursor-pointer disabled:bg-zinc-200 disabled:text-zinc-400 disabled:border-zinc-200 disabled:cursor-not-allowed dark:disabled:bg-zinc-800 dark:disabled:text-zinc-500 dark:disabled:border-zinc-800 min-w-28"
              onClick={handleItemsSave}
            >
              {isLoading ? "იტვირთება ..." : "ცვლილების შენახვა"}
            </button>
          </div>
        </Modal>
      </>
    );
  };
};
