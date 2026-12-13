export type SaleItem = {
  id: string;
  product_id: string;
  quantity: number;
  unit: string;
  products: { id: string; name: string };
};
