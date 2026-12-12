"use client"

import { Suspense, useEffect, useState } from "react"
import { SaleItemsList } from "./SaleItemsList"
import { SaleItem } from "../types"
import { getSaleItemsAction } from "../actions"

export const SaleItems = ({ orderId }: { orderId: string }) => {
  const [promise, setPromise] = useState<Promise<SaleItem[]> | null>(null)
  useEffect(() => {
    setPromise(getSaleItemsAction(orderId))
  }, [orderId])
  return (
    <div>
      {promise && (
        <Suspense fallback={<p>Loading...</p>}>
          <SaleItemsList promise={promise} />
        </Suspense>
      )}
    </div>
  )
}
