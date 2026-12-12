"use client"
import { use, useState } from "react"
import type { SaleItem } from "../types"
import { SaleItemsFields } from "./SaleItemsFields"

export function SaleItemsList({ promise }: { promise: Promise<SaleItem[]> }) {
  const [items, setItems] = useState<SaleItem[]>(use(promise))
  const handleChange = (newItems: SaleItem[]) => {
    setItems(newItems)
  }
  return <SaleItemsFields items={items} onChange={handleChange} />
}
