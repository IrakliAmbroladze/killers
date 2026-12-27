//Order.ts

import { Customer } from "@/types";
import { Employee } from "@/types/Employee";
import { PaymentType } from "@/types/PaymentType";
import { Provider } from "@/types/Provider";

export type SaleItems = {
  id: string;
  product_id: string;
  quantity: number;
  unit: string;
  products: {
    name: string;
  } | null;
};

export type SaleItemWithCategories = Omit<SaleItems, "products"> & {
  products: {
    name: string;
    product_categories: {
      categories: { id: number; name: string };
    }[];
  } | null;
};

export type OrderTag = {
  id: number;
  name: string;
};

export interface Order {
  id: string;
  created_at: string;
  customer_id: string;
  address: string;
  payment_type_id: number;
  quantity: number;
  unit: string;
  items: SaleItems[];
  order_tag_id: number | null;
  comment: string;
  document_is_sent: boolean | null;
  price: number;
  provider_id: number;
  seller_id: string;
  phone: string | null;
  email: string | null;
  delivery_date: string | null;
  technician: string | null;
  document: string | null;
  plan_time: string | null;
  approve: string | null;
  cancel: boolean | null;
  acceptance: boolean;
  inspection_doc: "default" | "unplanned" | "follow_up";
}

export interface OrderExtended extends Order {
  customers: Customer;
  payment_types: PaymentType;
  providers: Provider;
  employees: Employee;
  sale_items: SaleItemWithCategories[];
  order_tags: OrderTag;
}
