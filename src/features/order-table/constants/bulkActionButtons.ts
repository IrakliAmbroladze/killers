import { handleCopyRows, handleDeleteRows, handleSaveRows } from "@/utils";

export const bulkActionButtons = [
  { action: handleCopyRows, text: "copy" },
  { action: handleSaveRows, text: "save" },
  { action: handleDeleteRows, text: "delete" },
];
