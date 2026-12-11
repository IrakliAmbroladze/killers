// components/SaleItems.tsx  (no "use server", it's a Server Component by default)
import { fetchSaleItems } from "../backend"

export async function SaleItems({ orderId }: { orderId: string }) {
  const saleItems = await fetchSaleItems(orderId)
  return (
    <ul>
      {saleItems.map((item) => (
        <li key={item.id}>
          {item.products.name}: {item.quantity} {item.unit}
        </li>
      ))}
    </ul>
  )
}
