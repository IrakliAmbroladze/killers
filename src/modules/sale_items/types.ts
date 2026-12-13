// types.ts  (singular name, owned by this module)
export type SaleItem = {
  id: string;
  product_id: string;
  quantity: number;
  unit: string;
  products: { name: string };
};
