"use client";

import { useState, useMemo } from "react";
import type { Customer } from "@/types";
import { editCustomer } from "@/lib/editCustomer";
import { ContractorStatus } from "./ContractorStatus";

const CONTACT_FIELDS = ["address", "phone", "email"] as const;

const emptyEdit = {
  name: "",
  description: "",
  address: "",
  phone: "",
  email: "",
};

type Props = {
  data: Customer[];
};

export default function CustomersTable({ data }: Props) {
  const [customers, setCustomers] = useState<Customer[]>(data);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<keyof Customer>("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [edited, setEdited] = useState(emptyEdit);
  const [isSaving, setIsSaving] = useState(false);

  const pageSize = 50;

  // ---- Search + Sorting + Pagination ----
  const processed = useMemo(() => {
    let filtered = customers;

    // SEARCH
    if (search) {
      const searchTerm = search.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(searchTerm) ||
          c.id.toLowerCase().includes(searchTerm),
      );
    }

    // SORT
    filtered = [...filtered].sort((a, b) => {
      const A = a[sortKey] ?? "";
      const B = b[sortKey] ?? "";

      if (A < B) return sortDir === "asc" ? -1 : 1;
      if (A > B) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [customers, search, sortKey, sortDir]);

  // PAGINATION
  const totalPages = Math.ceil(processed.length / pageSize);
  const paginated = processed.slice((page - 1) * pageSize, page * pageSize);

  const toggleSort = (key: keyof Customer) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const handleEdit = (customer: Customer) => {
    setEditingId(customer.id);
    setEdited({
      name: customer.name,
      description: customer.description ?? "",
      address: customer.address ?? "",
      phone: customer.phone ?? "",
      email: customer.email ?? "",
    });
  };

  const handleFieldChange = (field: keyof typeof emptyEdit, value: string) =>
    setEdited((prev) => ({ ...prev, [field]: value }));

  const applyChanges = (id: string, changes: Partial<Customer>) =>
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...changes } : c)),
    );

  const handleSave = async (customer: Customer) => {
    const values = {
      name: edited.name,
      description: edited.description || null,
      address: edited.address.trim() || null,
      phone: edited.phone.trim() || null,
      email: edited.email.trim() || null,
    };

    // Keep only the edited fields, plus their old values for rollback
    const changedKeys = (Object.keys(values) as (keyof typeof values)[]).filter(
      (key) => (values[key] ?? "") !== (customer[key] ?? ""),
    );
    const pick = (source: Partial<Customer>): Partial<Omit<Customer, "id">> =>
      Object.fromEntries(changedKeys.map((key) => [key, source[key] ?? null]));
    const changes = pick(values);
    const previous = pick(customer);

    setEditingId(null);
    if (changedKeys.length === 0) return;

    // Optimistic update - update state immediately
    applyChanges(customer.id, changes);
    setIsSaving(true);

    try {
      const response = await editCustomer(customer.id, changes);

      if (response.status !== "OK") {
        throw new Error("Update failed");
      }
    } catch (error) {
      // Rollback on error
      applyChanges(customer.id, previous);
      console.error("Update failed:", error);
      alert("❌ დაფიქსირდა შეცდომა");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEdited(emptyEdit);
  };

  return (
    <div>
      <div className="flex flex-col items-center sm:flex-row justify-between gap-2 my-2">
        <h1 className="text-2xl font-semibold hidden sm:block">Customers</h1>
        {/* Search input */}
        <input
          className="border px-3 py-2 rounded w-64"
          placeholder="Search customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {/* Pagination */}
        <div className="flex gap-2">
          <button
            className="border px-3 py-1 rounded disabled:opacity-50"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </button>

          <span className="px-2 py-1">
            Page {page} / {totalPages}
          </span>

          <button
            className="border px-3 py-1 rounded disabled:opacity-50"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-auto max-h-[450px]">
        <table className="min-w-full border-gray-300">
          <thead className="sticky top-0 bg-[#6b7280] dark:bg-[#19171c]">
            <tr>
              <th className="border-x border-b px-3 py-2 text-left">ACTION</th>
              {[
                "id",
                "name",
                "description",
                ...CONTACT_FIELDS,
                "contractor",
                "source",
                "source_comment",
                "leave_reason",
              ].map((key) => (
                <th
                  key={key}
                  className="border-x border-b px-3 py-2 text-left cursor-pointer select-none"
                  onClick={() => toggleSort(key as keyof Customer)}
                >
                  {key.toUpperCase()}{" "}
                  {sortKey === key ? (sortDir === "asc" ? "▲" : "▼") : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.map((c) => {
              const isEditing = editingId === c.id;

              return (
                <tr key={c.id}>
                  <td className="border px-3 py-2">
                    {isEditing ? (
                      <div className="flex gap-2">
                        <button
                          className="text-green-600 hover:text-green-800 disabled:opacity-50"
                          onClick={() => handleSave(c)}
                          disabled={isSaving}
                        >
                          {isSaving ? "..." : "Save"}
                        </button>
                        <button
                          className="text-gray-600 hover:text-gray-800"
                          onClick={handleCancel}
                          disabled={isSaving}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        className="text-blue-600 hover:text-blue-800"
                        onClick={() => handleEdit(c)}
                      >
                        Edit
                      </button>
                    )}
                  </td>
                  <td className="border px-3 py-2">{c.id}</td>
                  <td className="border px-3 py-2">
                    {isEditing ? (
                      <input
                        type="text"
                        className="border px-2 py-1 rounded w-full"
                        value={edited.name}
                        onChange={(e) =>
                          handleFieldChange("name", e.target.value)
                        }
                      />
                    ) : (
                      c.name
                    )}
                  </td>
                  <td className="border px-3 py-2">
                    {isEditing ? (
                      <input
                        type="text"
                        className="border px-2 py-1 rounded w-full"
                        value={edited.description}
                        onChange={(e) =>
                          handleFieldChange("description", e.target.value)
                        }
                      />
                    ) : (
                      (c.description ?? "-")
                    )}
                  </td>
                  {CONTACT_FIELDS.map((field) => (
                    <td key={field} className="border px-3 py-2">
                      {isEditing ? (
                        <input
                          type="text"
                          className="border px-2 py-1 rounded w-full min-w-40"
                          value={edited[field]}
                          onChange={(e) =>
                            handleFieldChange(field, e.target.value)
                          }
                        />
                      ) : (
                        c[field] || "-"
                      )}
                    </td>
                  ))}
                  <td className="border px-3 py-2">
                    <ContractorStatus
                      customer={c}
                      onUpdated={(changes) => applyChanges(c.id, changes)}
                    />
                  </td>
                  <td className="border px-3 py-2">{c.source ?? "-"}</td>
                  <td className="border px-3 py-2">
                    {c.source_comment ?? "-"}
                  </td>
                  <td className="border px-3 py-2">{c.leave_reason ?? "-"}</td>
                </tr>
              );
            })}

            {paginated.length === 0 && (
              <tr>
                <td className="px-3 py-2 border text-center" colSpan={11}>
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
