"use client"
import type { SaleItem } from "../types"

type Props = {
  items: SaleItem[]
  onChange: (items: SaleItem[]) => void
}

export function SaleItemsFields({ items, onChange }: Props) {
  const updateQuantity = (id: string, quantity: number) =>
    onChange(items.map((i) => (i.id === id ? { ...i, quantity } : i)))

  return (
    <ul>
      {items.map((i) => (
        <li key={i.id}>
          {i.products.name}
          <input
            type="number"
            value={i.quantity}
            onChange={(e) => updateQuantity(i.id, Number(e.target.value))}
          />
          {i.unit}
        </li>
      ))}
    </ul>
  )
}
