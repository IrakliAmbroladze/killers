"use client"
import { use } from "react"
import type { SaleItem } from "../types"

export function SaleItemsList({ promise }: { promise: Promise<SaleItem[]> }) {
  const items = use(promise)
  return <ul>{items.map((i) => <li key={i.id}>
    {i.products.name}: {i.quantity} {i.unit}
  </li>)}</ul>
}
