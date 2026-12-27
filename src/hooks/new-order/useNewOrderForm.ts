import { addOrders, fetchCustomers } from "@/lib";
import { SaleItem } from "@/modules/sale_items";
import { Order, Customer } from "@/types";
import { useRef, useState } from "react";
// import { insertOrder } from "@/lib";
import { useDebouncedCallback } from "use-debounce";

const CONTACT_FIELDS = ["address", "phone", "email"] as const;
type ContactValues = Partial<Record<(typeof CONTACT_FIELDS)[number], string>>;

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
  // Current customer input, used to ignore lookups that finish too late
  const latestCustomerInput = useRef("");
  // Contact values that came from the customer rather than being typed
  const autofilled = useRef<ContactValues>({});

  // Fills fields that are empty or still hold the previous customer's data,
  // so anything the user typed is kept
  const fillContactFields = (customer: Customer) => {
    const previous = autofilled.current;
    const next: ContactValues = {};
    for (const field of CONTACT_FIELDS) {
      next[field] = customer[field] ?? "";
    }
    autofilled.current = next;

    setFormData((prev) => {
      const updated = { ...prev };
      for (const field of CONTACT_FIELDS) {
        const current = prev[field] ?? "";
        const canReplace = !current || current === previous[field];
        if (canReplace && current !== next[field]) updated[field] = next[field];
      }
      return updated;
    });
  };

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
    if (latestCustomerInput.current !== value) return;
    const found = res?.[0] ?? null;
    setCustomer(found);
    if (found) fillContactFields(found);
  }, 500);

  const handleCustomerInput = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    handleChange(e);
    latestCustomerInput.current = e.target.value;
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
        autofilled.current = {};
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
    latestCustomerInput.current = cust.id;
    setCustomer(cust);
    fillContactFields(cust);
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
