"use client";

import { Suspense, useEffect, useState } from "react";
import { SaleItemsList } from "./SaleItemsList";
import { SaleItem } from "../types";
import { getSaleItemsAction } from "../actions";

export const SaleItems = ({
  orderId,
  onChangeAction,
}: {
  orderId: string;
  onChangeAction: (newItems: SaleItem[]) => void;
}) => {
  const [promise, setPromise] = useState<Promise<SaleItem[]> | null>(null);
  useEffect(() => {
    setPromise(getSaleItemsAction(orderId) ?? null);
  }, [orderId]);
  return (
    <div className="dark:text-white">
      {promise && (
        <Suspense fallback={<p>Loading...</p>}>
          <SaleItemsList
            promise={promise}
            onChangeAction={onChangeAction}
            orderId={orderId}
          />
        </Suspense>
      )}
    </div>
  );
};
