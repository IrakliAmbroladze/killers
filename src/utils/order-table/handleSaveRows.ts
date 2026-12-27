//handleSaveRows.ts

import { RefObject } from "react";
import { AgGridReact } from "ag-grid-react";
import { editOrders } from "@/lib";
import { OrderExtended } from "@/modules/orders/types";
import { normalizeOrder } from "@/features/order-table/utils/normalize";
import { ordersPathName } from "@/app/protected/orders/constants/ordersPathName";

export const handleSaveRows = async (
  gridRef: RefObject<AgGridReact<OrderExtended> | null>,
) => {
  const api = gridRef.current?.api;
  if (!api) return;

  // Commit the cell that is still being edited, if any
  api.stopEditing();
  const selectedRows = api.getSelectedRows();

  if (selectedRows.length === 0) {
    alert("მონიშნე შესანახი მინიმუმ ერთი შეკვეთა.");
    return;
  }

  if (selectedRows.length > 200) {
    alert("ორასზე მეტი მონაცემის შენახვაზე შეზღუდვაა");
    return;
  }

  api.setGridOption("loading", true);
  try {
    const { failed } = await editOrders(
      selectedRows.map((row) => ({ ...normalizeOrder(row), id: row.id })),
      ordersPathName,
    );

    if (failed.length === 0) {
      api.deselectAll();
      alert(`✅ შენახულია ${selectedRows.length} შეკვეთა`);
      return;
    }

    // Leave only the failed rows selected so they can be retried
    const failedIds = new Set(failed.map((f) => f.id));
    api.forEachNode((node) => {
      if (node.isSelected() && node.data && !failedIds.has(node.data.id)) {
        node.setSelected(false);
      }
    });
    console.error("Failed to save orders:", failed);
    alert(
      `❌ ვერ შეინახა ${failed.length} შეკვეთა ${selectedRows.length}-დან:\n` +
        failed.map((f) => `${f.id}: ${f.message}`).join("\n"),
    );
  } catch (error) {
    console.error("Bulk save failed:", error);
    alert("❌ შენახვისას მოხდა შეცდომა.");
  } finally {
    api.setGridOption("loading", false);
  }
};
