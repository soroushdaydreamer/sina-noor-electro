"use client"

import { useState, useTransition } from "react"
import { Search, Plus, Phone, MapPin, X, Check, Trash2, Users } from "lucide-react"
import { type Customer } from "@/lib/db/schema"
import { createCustomer, updateCustomer, deleteCustomer, getCustomers } from "@/app/actions/customers"

interface Props {
  initialCustomers: Customer[]
}

const EMPTY_FORM = { name: "", phone: "", address: "", notes: "" }
type ModalMode = "add" | "edit" | null

export default function CustomersClient({ initialCustomers }: Props) {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers)
  const [search, setSearch] = useState("")
  const [modalMode, setModalMode] = useState<ModalMode>(null)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)
  const [form, setForm] = useState({ ...EMPTY_FORM })
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null)
  const [error, setError] = useState("")
  const [isPending, startTransition] = useTransition()

  function handleSearch(val: string) {
    setSearch(val)
    startTransition(async () => {
      const data = await getCustomers(val || undefined)
      setCustomers(data)
    })
  }

  function openAdd() {
    setForm({ ...EMPTY_FORM })
    setEditingCustomer(null)
    setError("")
    setModalMode("add")
  }

  function openEdit(c: Customer) {
    setForm({ name: c.name, phone: c.phone ?? "", address: c.address ?? "", notes: c.notes ?? "" })
    setEditingCustomer(c)
    setError("")
    setModalMode("edit")
  }

  function closeModal() { setModalMode(null); setEditingCustomer(null); setError("") }

  async function handleSave() {
    if (!form.name.trim()) { setError("نام مشتری الزامی است"); return }
    setError("")
    startTransition(async () => {
      const payload = {
        name: form.name.trim(),
        phone: form.phone || undefined,
        address: form.address || undefined,
        notes: form.notes || undefined,
      }
      if (modalMode === "add") await createCustomer(payload)
      else if (editingCustomer) await updateCustomer(editingCustomer.id, payload)
      const data = await getCustomers(search || undefined)
      setCustomers(data)
      closeModal()
    })
  }

  async function handleDelete(id: number) {
    startTransition(async () => {
      await deleteCustomer(id)
      const data = await getCustomers(search || undefined)
      setCustomers(data)
      setDeleteConfirmId(null)
    })
  }

  return (
    <div className="flex flex-col pb-4 relative">
      {/* Header */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <button onClick={openAdd} className="p-2 rounded-xl bg-[#d4a536] hover:bg-[#c4952a] transition" aria-label="افزودن مشتری">
          <Plus className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-base font-bold text-[#2d2626]">مدیریت مشتریان</h1>
      </div>

      {/* Search */}
      <div className="px-4 mb-4">
        <div className="flex items-center gap-2 bg-white rounded-2xl border border-[#e8e6e1] px-4 py-3">
          <Search className="w-4 h-4 text-[#9a9390] shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="جستجوی نام مشتری..."
            className="flex-1 bg-transparent text-sm text-right text-[#2d2626] placeholder-[#9a9390] outline-none"
          />
        </div>
      </div>

      {/* List */}
      {customers.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center px-8">
          <div className="w-16 h-16 rounded-2xl bg-[#f3f1ed] flex items-center justify-center mb-4">
            <Users className="w-7 h-7 text-[#9a9390]" />
          </div>
          <p className="text-sm text-[#9a9390]">مشتری‌ای ثبت نشده است</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 px-4">
          {customers.map((c) => (
            <div key={c.id} className="bg-white rounded-2xl p-4 border border-[#e8e6e1]">
              <div className="flex items-start justify-between mb-2">
                <button onClick={() => openEdit(c)} className="text-xs text-[#d4a536] border border-[#d4a536] rounded-xl px-3 py-1.5 hover:bg-[#fffbeb] transition">
                  ویرایش
                </button>
                <p className="text-base font-semibold text-[#2d2626]">{c.name}</p>
              </div>
              {c.phone && (
                <div className="flex items-center justify-end gap-1.5 text-sm text-[#9a9390] mb-1">
                  <span dir="ltr">{c.phone}</span>
                  <Phone className="w-3.5 h-3.5" />
                </div>
              )}
              {c.address && (
                <div className="flex items-center justify-end gap-1.5 text-xs text-[#9a9390]">
                  <span>{c.address}</span>
                  <MapPin className="w-3.5 h-3.5" />
                </div>
              )}
              {deleteConfirmId === c.id ? (
                <div className="mt-3 flex items-center gap-2 justify-end border-t border-[#f3f1ed] pt-3">
                  <p className="text-xs text-[#9a9390] ml-auto">حذف این مشتری؟</p>
                  <button onClick={() => setDeleteConfirmId(null)} className="px-3 py-1.5 rounded-xl bg-[#f3f1ed] text-xs hover:bg-[#e8e6e1] transition">انصراف</button>
                  <button onClick={() => handleDelete(c.id)} className="px-3 py-1.5 rounded-xl bg-red-500 text-xs text-white hover:bg-red-600 transition">حذف</button>
                </div>
              ) : (
                <button onClick={() => setDeleteConfirmId(c.id)} className="mt-3 w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs text-[#9a9390] hover:text-red-500 hover:bg-red-50 transition border-t border-[#f3f1ed] pt-3">
                  <Trash2 className="w-3.5 h-3.5" />
                  حذف مشتری
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* FAB */}
      <button
        onClick={openAdd}
        className="fixed bottom-24 left-4 bg-[#d4a536] text-white rounded-2xl px-5 py-3.5 flex items-center gap-2 shadow-lg hover:bg-[#c4952a] active:scale-95 transition z-30"
      >
        <Plus className="w-5 h-5" />
        <span className="text-sm font-semibold">افزودن مشتری</span>
      </button>

      {/* Modal */}
      {modalMode && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-end" onClick={closeModal}>
          <div className="bg-white w-full rounded-t-3xl p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <button onClick={closeModal} className="p-2 rounded-xl hover:bg-[#f3f1ed] transition">
                <X className="w-5 h-5 text-[#9a9390]" />
              </button>
              <h2 className="text-base font-bold text-[#2d2626]">
                {modalMode === "add" ? "افزودن مشتری جدید" : "ویرایش مشتری"}
              </h2>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { label: "نام مشتری *", field: "name", placeholder: "نام کامل" },
                { label: "شماره تلفن", field: "phone", placeholder: "09xxxxxxxxx" },
                { label: "آدرس", field: "address", placeholder: "آدرس مشتری" },
                { label: "یادداشت", field: "notes", placeholder: "توضیحات اضافی..." },
              ].map(({ label, field, placeholder }) => (
                <div key={field} className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-[#2d2626] text-right">{label}</label>
                  <input
                    type="text"
                    value={form[field as keyof typeof form]}
                    onChange={(e) => setForm((p) => ({ ...p, [field]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full bg-[#f3f1ed] rounded-xl px-4 py-3 text-sm text-right text-[#2d2626] placeholder-[#9a9390] outline-none focus:ring-2 focus:ring-[#d4a536] transition"
                  />
                </div>
              ))}
            </div>
            {error && <div className="mt-3 text-sm text-red-500 bg-red-50 rounded-xl px-4 py-3 text-center">{error}</div>}
            <button
              onClick={handleSave}
              disabled={isPending}
              className="mt-5 w-full bg-[#d4a536] text-white font-semibold py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#c4952a] transition disabled:opacity-60"
            >
              {isPending ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Check className="w-5 h-5" /><span>ذخیره</span></>}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
