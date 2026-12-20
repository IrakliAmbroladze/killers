import { addOrders, fetchCustomers } from "@/lib";
import { SaleItem } from "@/modules/sale_items";
import { Order, Customer } from "@/types";
import { useState } from "react";
// import { insertOrder } from "@/lib";
import { useDebouncedCallback } from "use-debounce";

export const useNewOrderForm = ({
  formData,
  setFormData,
  searchCustomers,
  setCustomer,
  closeSearch,
  initialData,
}: {
  formData: Partial<Order>;
  setFormData: React.Dispatch<React.SetStateAction<Partial<Order>>>;
  searchCustomers: (term: string) => void;
  setCustomer: React.Dispatch<React.SetStateAction<Customer | null>>;
  closeSearch: () => void;
  initialData: Partial<Order>;
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const updateFormData = (key: string, value: string) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  const updateItemsInput = (saleItems: SaleItem[]) =>
    setFormData((prev) => ({ ...prev, items: saleItems }));

  const updateQuantity = ({
    quantity,
    unit,
  }: {
    quantity: number;
    unit: string;
  }) => setFormData((prev) => ({ ...prev, quantity, unit }));

  const debouncedSearch = useDebouncedCallback(async (value: string) => {
    if (!value.trim()) {
      setCustomer(null);
      return;
    }
    searchCustomers(value);
    const res = await fetchCustomers(value, "exact");
    setCustomer(res?.[0] ?? null);
  }, 500);

  const handleCustomerInput = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    handleChange(e);
    debouncedSearch(e.target.value);
  };

  const handleCustomerBlur = () => {
    debouncedSearch.flush();
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement | HTMLSelectElement>,
  ) => {
    setIsSubmitting(true);
    e.preventDefault();
    if (!formData.customer_id) {
      alert("Please select a customer");
      setIsSubmitting(false);
      return;
    }
    const res = await fetchCustomers(formData.customer_id, "exact");
    if (!res?.length) {
      alert("Customer does not exist");
      setIsSubmitting(false);
      return;
    }
    try {
      if (!formData.items) return;
      const response = await addOrders([
        {
          ...formData,
          created_at: new Date().toISOString(),
          order_tag_id: formData.order_tag_id
            ? Number(formData.order_tag_id)
            : null,
          items: [...formData.items],
        },
      ]);
      if (response.status == "OK") {
        alert(response.message);
        setFormData(initialData);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error("Error inserting orders", error);
      alert("❌ დაფიქსირდა შეცდომა შეკვეთის დამატებისას.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSelectCustomer = (cust: Customer) => {
    setFormData((prev) => ({ ...prev, customer_id: cust.id }));
    setCustomer(cust);
    closeSearch();
  };

  return {
    handleChange,
    handleCustomerInput,
    handleSelectCustomer,
    handleSubmit,
    handleCustomerBlur,
    updateFormData,
    updateItemsInput,
    updateQuantity,
    isSubmitting,
  };
};
