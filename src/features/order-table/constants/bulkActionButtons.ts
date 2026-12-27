import { handleCopyRows, handleDeleteRows, handleSaveRows } from "@/utils";

export const bulkActionButtons = [
  { action: handleCopyRows, text: "copy selections" },
  { action: handleSaveRows, text: "save selections" },
  { action: handleDeleteRows, text: "delete selections" },
];
