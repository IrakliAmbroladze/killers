"use client";
import { useState } from "react";
import { useNewOrderForm, useCustomerSearch } from "@/hooks";
import type { Order, Customer } from "@/types";
import { CustomerSearchModal } from "./CustomerSearchModal";
import { User } from "@supabase/supabase-js";
import Link from "next/link";
import { newCustomerPathName } from "@/app/protected/orders/constants/ordersPathName";
import { SaleItems } from "@/modules/sale_items";
import { SearchSelect } from "@/modules/search_select";

export const NewOrderForm = ({ user }: { user: User | null }) => {
  const orderId = "";
  const initialData = {
    customer_id: "",
    address: "",
    payment_type_id: 1,
    items: [],
    price: 0,
    provider_id: 1,
    order_tag_id: null,
    seller_id: user?.id,
    delivery_date: null,
    comment: "",
  };

  const [formData, setFormData] = useState<Partial<Order>>(initialData);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const { searchResults, isOpen, searchCustomers, closeSearch } =
    useCustomerSearch();
  const {
    isSubmitting,
    handleSubmit,
    handleChange,
    handleCustomerInput,
    handleSelectCustomer,
    handleCustomerBlur,
    updateItemsInput,
  } = useNewOrderForm({
    formData,
    setFormData,
    searchCustomers,
    setCustomer,
    closeSearch,
    initialData,
  });

  const isSubmitBtnDisabled = isSubmitting || !formData.items?.length;
  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-zinc-900 shadow-xl rounded-2xl p-6 sm:p-8 border border-zinc-100 dark:border-zinc-800 transition-all">
      <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-6 pb-2 border-b border-zinc-100 dark:border-zinc-800">
        ახალი ორდერი
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-4">
          <div className="relative grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <input
                type="text"
                name="customer_id"
                placeholder="ს/კ ან სახელი"
                onChange={handleCustomerInput}
                onBlur={handleCustomerBlur}
                required
                className="flex-1 px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 placeholder:text-zinc-400 transition-all"
                value={formData.customer_id ?? ""}
              />
            </div>
            <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300 min-h-[38px] flex items-center">
              {formData.customer_id ? (
                customer ? (
                  <span className="inline-flex items-center px-3 py-1 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-lg text-xs font-semibold">
                    {customer.name}
                  </span>
                ) : (
                  <div className="flex items-center gap-2 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 p-2 rounded-lg text-xs">
                    <span className="text-amber-800 dark:text-amber-300">
                      მომხმარებელი არ არსებობს
                    </span>
                    <Link
                      href={newCustomerPathName}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-medium active:scale-95 px-3 py-1.5 rounded-md transition-all shadow-sm"
                    >
                      დაამატე ახალი
                    </Link>
                  </div>
                )
              ) : (
                ""
              )}
            </div>

            {isOpen && (
              <CustomerSearchModal
                results={searchResults}
                onSelect={handleSelectCustomer}
              />
            )}
            <input
              name="address"
              placeholder="მისამართი"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 placeholder:text-zinc-400 transition-all"
            />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-0.5 bg-zinc-50 dark:bg-zinc-800/30 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-auto">
              <label
                htmlFor="delivery-date"
                className="text-sm text-zinc-700 dark:text-zinc-300"
              >
                ჩაბარების თარიღი:
              </label>
              <input
                name="delivery_date"
                type="date"
                value={formData.delivery_date ?? ""}
                onChange={handleChange}
                className="px-3 py-1.5 text-sm border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <input
              name="phone"
              placeholder="+995 555 ..."
              value={formData.phone ?? ""}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 placeholder:text-zinc-400 transition-all"
            />
            <input
              name="email"
              placeholder="email"
              value={formData.email ?? ""}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 placeholder:text-zinc-400 transition-all"
            />

            <select
              itemType="number"
              name="payment_type_id"
              defaultValue={formData.payment_type_id}
              onChange={handleChange}
              required
              className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 transition-all cursor-pointer"
            >
              <option value="1">გადარიცხვა</option>
              <option value="2">ხელზე</option>
            </select>
          </div>
          <SearchSelect
            list={[
              { key: "1", value: "one" },
              { key: "2", value: "two" },
              { key: "3", value: "three" },
              { key: "4", value: "four" },
            ]}
            handleSelectAction={(args) => {
              if (!args) {
                console.log("empty selection");
                return;
              }
              console.log("selected");
              console.log(args.key, " ", args.value);
            }}
          />
          <SaleItems orderId={orderId} onChangeAction={updateItemsInput} />
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            <label className="flex gap-2 items-center">
              <span className="text-sm dark:text-zinc-100">tag:</span>
              <select
                name="order_tag_id"
                defaultValue={formData.order_tag_id ?? ""}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 transition-all cursor-pointer "
              >
                <option value=""></option>
                <option value="1">არაგეგმიური</option>
                <option value="2">followup</option>
                <option value="3">ზეგანაკვეთური</option>
              </select>
            </label>
            <div className="flex whitespace-nowrap items-center gap-2 dark:text-zinc-100 text-sm">
              <span>საერთო ფასი</span>
              <input
                name="price"
                type="number"
                placeholder="Total Amount"
                value={formData.price}
                onChange={handleChange}
                required
                className="[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none w-full  px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 placeholder:text-zinc-400 transition-all"
              />
            </div>
            <select
              name="provider_id"
              defaultValue={formData.provider_id}
              onChange={handleChange}
              required
              className="w-full px-0.5 py-2.5 text-[11px] bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 transition-all cursor-pointer"
            >
              <option value="1">405049923 LTD KILL (VAT)</option>
              <option value="2">405140217 LTD KILLER</option>
            </select>
          </div>
          <textarea
            placeholder="კომენტარი"
            className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:text-zinc-100 placeholder:text-zinc-400 transition-all"
            name="comment"
            value={formData.comment}
            onChange={handleChange}
          />
        </div>

        <button
          disabled={isSubmitBtnDisabled}
          type="submit"
          className="whitespace-nowrap w-full py-3 px-4 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 font-semibold text-sm rounded-xl active:scale-[0.98] transition-all shadow-md cursor-pointer disabled:bg-zinc-200 disabled:text-zinc-400 disabled:hover:bg-zinc-200 disabled:active:scale-100 disabled:shadow-none disabled:cursor-not-allowed dark:disabled:bg-zinc-800 dark:disabled:text-zinc-500 dark:disabled:hover:bg-zinc-800"
        >
          ორდერის შექმნა
        </button>
      </form>
    </div>
  );
};
