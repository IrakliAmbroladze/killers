export type Product = {
  id: string;
  name: string;
};
export type SaleItem = {
  id: string;
  product_id: string;
  quantity: number;
  unit: string;
  products: Product;
};
