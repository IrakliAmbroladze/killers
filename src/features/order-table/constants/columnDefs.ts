//screen size

import type { ColDef } from "ag-grid-community";
import * as Renderer from "../renderers";
import { RefObject } from "react";
import { AgGridReact } from "ag-grid-react";
import { formatAgGridDate } from "../utils";
import { dateOnlyComparator } from "../utils/customDateComparator";
import { validDecimalNumberRegex } from "@/constants/regex";
import { OrderExtended } from "@/modules/orders/types";
// import * as Utils from "@/utils";

// id of the "service" row in the categories table
const SERVICE_CATEGORY_ID = 2;

export const getColumnDefs = (
  gridRef: RefObject<AgGridReact<OrderExtended> | null>,
  isSmallScreen: boolean,
): ColDef<OrderExtended>[] => {
  // null, not undefined: AG Grid ignores undefined and would keep the columns pinned
  const actionsPinned = isSmallScreen ? null : "left";
  const tags = [
    { id: 1, name: "არაგეგმიური" },
    { id: 2, name: "followup" },
    { id: 3, name: "ზეგანაკვეთური" },
  ];
  const tagNameById = new Map(tags.map((t) => [t.id, t.name]));

  return [
    {
      field: "delete",
      headerName: "D",
      cellRenderer: Renderer.createDeleteButton(gridRef),
      editable: false,
      pinned: actionsPinned,
      filter: false,
      width: 50,
    } as unknown as ColDef<OrderExtended>,
    {
      field: "copy",
      headerName: "C",
      cellRenderer: Renderer.createCopyButton(gridRef),
      editable: false,
      pinned: actionsPinned,
      filter: false,
      width: 50,
    } as unknown as ColDef<OrderExtended>,
    {
      field: "save",
      headerName: "S",
      cellRenderer: Renderer.SaveButton,
      editable: false,
      pinned: actionsPinned,
      filter: false,
      width: 50,
    } as unknown as ColDef<OrderExtended>,
    {
      field: "view",
      headerName: "V",
      cellRenderer: Renderer.createViewButton(),
      editable: false,
      pinned: actionsPinned,
      filter: false,
      width: 50,
    } as unknown as ColDef<OrderExtended>,
    {
      headerName: "Date",
      field: "created_at",
      filter: "agDateColumnFilter",
      cellEditor: "agDateCellEditor",
      valueGetter: (params) => {
        const value = params.data?.created_at;
        return value ? new Date(value) : null;
      },
      valueSetter: (params) => {
        if (params.newValue) {
          const date = new Date(params.newValue);
          const formattedDate = date.toLocaleDateString("en-CA");
          params.data.created_at = formattedDate;
          return true;
        }
        return false;
      },
      filterParams: {
        comparator: dateOnlyComparator,
      },
      valueFormatter: formatAgGridDate,
      width: 120,
    },

    { headerName: "Customer", field: "customers.name", editable: false },
    {
      headerName: "Identity",
      field: "customer_id",
      width: 120,
    },
    { field: "address" },
    {
      headerName: "Payment",
      field: "payment_types.name",
      width: 120,
      cellEditor: "agSelectCellEditor",
      cellEditorParams: {
        values: ["გადარიცხვა", "ხელზე"],
      },
    },
    {
      headerName: "items",
      field: "sale_items",
      editable: false,
      cellRenderer: Renderer.createEditButton(),
      valueGetter: (params) => {
        const order: Record<string, number> = {
          "4862014502": 1,
          "4862014503": 2,
        };

        const items = [...(params?.data?.sale_items ?? [])].sort(
          (a, b) => (order[a.product_id] ?? 3) - (order[b.product_id] ?? 3),
        );

        const value = items.map((item) => {
          const isService = item.products?.product_categories.some(
            (pc) => pc.categories.id === SERVICE_CATEGORY_ID,
          );

          if (isService) return item.products?.name;

          return `${item.product_id.slice(-4)} ${item.products?.name} ${item.quantity}${item.unit}`;
        });

        return value.join(", ");
      },
    },
    {
      headerName: "tag",
      field: "order_tag_id",
      filterValueGetter: (p) => {
        const id = p.data?.order_tag_id;
        return id == null ? "" : (tagNameById.get(id) ?? "");
      },
      width: 120,
      editable: true,
      cellEditor: "agSelectCellEditor",
      cellEditorParams: {
        values: [null, ...tags.map((t) => t.id)],
      },
      valueFormatter: (p) => tagNameById.get(p.value) ?? "",
      cellDataType: false,
      filter: "agTextColumnFilter",
    },
    { field: "comment", width: 150 },
    {
      field: "quantity",
      width: 100,
      editable: true,
      valueFormatter: (params) => {
        return params.value != null ? Number(params.value).toFixed(2) : "";
      },
      valueParser: (params) => {
        const input = params.newValue?.toString().trim();

        if (!validDecimalNumberRegex.test(input)) {
          alert("⚠️ ჩაწერე მხოლოდ რიცხვი. ათწილადისთვის გამოიყენე წერტილი (.)");
          return params.oldValue;
        }
        return Number(input);
      },
      cellClass: "ag-right-aligned-cell",
      filter: "agNumberColumnFilter",
    },
    {
      field: "unit",
      width: 100,
    },
    {
      headerName: "Total",
      field: "price",
      width: 100,
      editable: true,
      valueFormatter: (params) => {
        return params.value != null ? Number(params.value).toFixed(2) : "";
      },
      valueParser: (params) => {
        const input = params.newValue?.toString().trim();

        if (!validDecimalNumberRegex.test(input)) {
          alert("⚠️ ჩაწერე მხოლოდ რიცხვი. ათწილადისთვის გამოიყენე წერტილი (.)");
          return params.oldValue;
        }
        return Number(input);
      },
      cellClass: "ag-right-aligned-cell",
      filter: "agNumberColumnFilter",
    },
    {
      headerName: "Provider",
      field: "providers.name",
      cellEditor: "agSelectCellEditor",
      cellEditorParams: {
        values: ["405049923 LTD KILL (VAT)", "405140217 LTD KILLER"],
      },
    },
    { headerName: "Seller", field: "employees.display_name", width: 100 },
    { field: "phone", width: 100 },
    { field: "email", width: 100 },
    {
      field: "delivery_date",
      filter: "agDateColumnFilter",
      cellEditor: "agDateCellEditor",
      valueGetter: (params) => {
        const value = params.data?.delivery_date;
        return value ? new Date(value) : null;
      },
      valueSetter: (params) => {
        if (params.newValue) {
          const date = new Date(params.newValue);
          const formattedDate = date.toLocaleDateString("en-CA");
          params.data.delivery_date = formattedDate;
          return true;
        }
        return false;
      },
      filterParams: {
        comparator: dateOnlyComparator,
      },
      valueFormatter: formatAgGridDate,
      width: 120,
    },
    { field: "technician", editable: false, width: 150 },
    { headerName: "sent", field: "document_is_sent", width: 100 },
    {
      field: "document",
      cellRenderer: Renderer.documentLinkRenderer,
      width: 100,
    },
    {
      headerName: "source",
      field: "customers.source",
      editable: false,
    },

    {
      headerName: "source_comment",
      field: "customers.source_comment",
      editable: false,
    },
    { headerName: "Order_id", field: "id", editable: false },
    { field: "plan_time", editable: false },
    { field: "approve", editable: false },
    {
      headerName: "contractor",
      field: "customers.contractor",
      editable: false,
      valueGetter: (params) =>
        params.data?.customers.contractor ? "yes" : "No",
    },
  ];
};
