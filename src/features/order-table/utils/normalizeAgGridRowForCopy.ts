import { OrderExtended } from "@/modules/orders/types";

export const normalizeAgGridRowForCopy = (
  row: OrderExtended,
  date = new Date().toISOString(),
) => {
  const {
    id: _id,
    customers: _customers,
    employees: _employees,
    payment_types: _paymentTypes,
    providers: _providers,
    delivery_date: _deliveryDate,
    technician: _technician,
    document: _document,
    plan_time: _planTime,
    approve: _approve,
    items: _oldItems,
    sale_items,
    ...plainOrder
  } = row;
  console.log(
    _id,
    _customers,
    _employees,
    _paymentTypes,
    _providers,
    _deliveryDate,
    _technician,
    _document,
    _planTime,
    _approve,
    _oldItems,

  )
  return {
    ...plainOrder,
    created_at: date,
    items: sale_items.map(({ product_id, quantity, unit }) => ({
      product_id,
      quantity,
      unit,
    })),
  };
};
