"use client"

import { useState, useTransition, useCallback } from "react"
import { Search, Plus, Pencil, Trash2, QrCode, Globe, X, Check } from "lucide-react"
import { type Product, type Category } from "@/lib/db/schema"
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/app/actions/products"
import { createCategory } from "@/app/actions/categories"

interface Props {
  initialProducts: Product[]
  categories: Category[]
}

function formatPrice(n: number | string) {
  return new Intl.NumberFormat("fa-IR").format(Number(n))
}

type ModalMode = "add" | "edit" | "addCategory" | null

const EMPTY_FORM = {
  name: "",
  sku: "",
  barcode: "",
  brand: "",
  unit: "عدد",
  buyPrice: "",
  sellPrice: "",
  stock: "",
  minStock: "5",
  description: "",
  categoryId: "",
}

export default function WarehouseClient({ initialProducts, categories: initialCategories }: Props) {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [categories, setCategories] = useState<Category[]>(initialCategories)
  const [search, setSearch] = useState("")
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null)
  const [modalMode, setModalMode] = useState<ModalMode>(null)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [form, setForm] = useState({ ...EMPTY_FORM })
  const [newCategoryName, setNewCategoryName] = useState("")
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null)
  const [error, setError] = useState("")
  const [isPending, startTransition] = useTransition()

  const refreshProducts = useCallback((q?: string, catId?: number | null) => {
    startTransition(async () => {
      const data = await getProducts(q ?? search, catId !== undefined ? catId ?? undefined : activeCategoryId ?? undefined)
      setProducts(data)
    })
  }, [search, activeCategoryId])

  function handleSearch(val: string) {
    setSearch(val)
    startTransition(async () => {
      const data = await getProducts(val, activeCategoryId ?? undefined)
      setProducts(data)
    })
  }

  function handleCategoryFilter(catId: number | null) {
    setActiveCategoryId(catId)
    startTransition(async () => {
      const data = await getProducts(search, catId ?? undefined)
      setProducts(data)
    })
  }

  function openAdd() {
    setForm({ ...EMPTY_FORM })
    setEditingProduct(null)
    setError("")
    setModalMode("add")
  }

  function openEdit(product: Product) {
    setForm({
      name: product.name,
      sku: product.sku ?? "",
      barcode: product.barcode ?? "",
      brand: product.brand ?? "",
      unit: product.unit,
      buyPrice: String(product.buyPrice),
      sellPrice: String(product.sellPrice),
      stock: String(product.stock),
      minStock: String(product.minStock),
      description: product.description ?? "",
      categoryId: product.categoryId ? String(product.categoryId) : "",
    })
    setEditingProduct(product)
    setError("")
    setModalMode("edit")
  }

  function closeModal() {
    setModalMode(null)
    setEditingProduct(null)
    setError("")
  }

  function updateForm(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSave() {
    if (!form.name.trim()) { setError("نام کالا الزامی است"); return }
    if (!form.buyPrice || !form.sellPrice) { setError("قیمت خرید و فروش الزامی است"); return }
    setError("")
    startTransition(async () => {
      const payload = {
        name: form.name.trim(),
        sku: form.sku || undefined,
        barcode: form.barcode || undefined,
        brand: form.brand || undefined,
        unit: form.unit || "عدد",
        buyPrice: Number(form.buyPrice),
        sellPrice: Number(form.sellPrice),
        stock: Number(form.stock) || 0,
        minStock: Number(form.minStock) || 5,
        description: form.description || undefined,
        categoryId: form.categoryId ? Number(form.categoryId) : undefined,
      }
      if (modalMode === "add") {
        await createProduct(payload)
      } else if (editingProduct) {
        await updateProduct(editingProduct.id, payload)
      }
      const data = await getProducts(search, activeCategoryId ?? undefined)
      setProducts(data)
      closeModal()
    })
  }

  async function handleDelete(id: number) {
    startTransition(async () => {
      await deleteProduct(id)
      const data = await getProducts(search, activeCategoryId ?? undefined)
      setProducts(data)
      setDeleteConfirmId(null)
    })
  }

  async function handleAddCategory() {
    if (!newCategoryName.trim()) return
    startTransition(async () => {
      await createCategory({ name: newCategoryName.trim() })
      setNewCategoryName("")
      setModalMode(null)
      // refresh categories by re-fetching (categories list doesn't auto-update, trigger full reload)
      window.location.reload()
    })
  }

  const stockBadge = (stock: number, minStock: number) => {
    if (stock <= 0) return { label: "ناموجود", className: "bg-red-100 text-red-600" }
    if (stock <= minStock) return { label: "کم موجود", className: "bg-orange-100 text-orange-600" }
    return { label: "موجود", className: "bg-green-100 text-green-700" }
  }

  const categoryName = (id: number | null) =>
    categories.find((c) => c.id === id)?.name ?? ""

  return (
    <div className="flex flex-col pb-4 relative">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-xl bg-white border border-[#e8e6e1] hover:bg-[#f3f1ed] transition">
            <Globe className="w-4 h-4 text-[#d4a536]" />
          </button>
          <button className="p-2 rounded-xl bg-white border border-[#e8e6e1] hover:bg-[#f3f1ed] transition">
            <QrCode className="w-4 h-4 text-[#d4a536]" />
          </button>
        </div>
        <h1 className="text-base font-bold text-[#2d2626]">مدیریت انبار کالا الکتریکی</h1>
      </div>

      {/* Search */}
      <div className="px-4 mb-3">
        <p className="text-xs text-[#9a9390] text-right mb-1">جستجوی کالا</p>
        <div className="flex items-center gap-2 bg-white rounded-2xl border border-[#e8e6e1] px-4 py-3">
          <Search className="w-4 h-4 text-[#9a9390] shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="جستجوی نام، بارکد یا کد کالا (SKU)..."
            className="flex-1 bg-transparent text-sm text-right text-[#2d2626] placeholder-[#9a9390] outline-none"
          />
        </div>
      </div>

      {/* Category management button */}
      <div className="px-4 mb-3">
        <button
          onClick={() => setModalMode("addCategory")}
          className="w-full flex items-center justify-between px-4 py-3 rounded-2xl border border-[#d4a536] bg-white hover:bg-[#fffbeb] transition"
        >
          <span className="text-[#d4a536] text-sm font-medium">مدیریت و افزودن دسته‌بندی‌ها</span>
          <span className="text-[#d4a536] text-lg">+</span>
        </button>
      </div>

      {/* Category pills */}
      <div className="flex items-center gap-2 px-4 mb-4 overflow-x-auto scrollbar-none" dir="ltr">
        <button
          onClick={() => handleCategoryFilter(null)}
          className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition ${
            activeCategoryId === null
              ? "bg-[#d4a536] text-white"
              : "bg-white border border-[#e8e6e1] text-[#2d2626] hover:bg-[#f3f1ed]"
          }`}
        >
          همه
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryFilter(cat.id)}
            className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition whitespace-nowrap ${
              activeCategoryId === cat.id
                ? "bg-[#d4a536] text-white"
                : "bg-white border border-[#e8e6e1] text-[#2d2626] hover:bg-[#f3f1ed]"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Product list */}
      {isPending ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-4 border-[#d4a536] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center px-8">
          <div className="w-16 h-16 rounded-2xl bg-[#f3f1ed] flex items-center justify-center mb-4">
            <Search className="w-7 h-7 text-[#9a9390]" />
          </div>
          <p className="text-sm text-[#9a9390]">کالایی یافت نشد</p>
          <p className="text-xs text-[#9a9390] mt-1">اولین کالا را اضافه کنید</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 px-4">
          {products.map((product) => {
            const badge = stockBadge(product.stock, product.minStock)
            const catName = categoryName(product.categoryId)
            return (
              <div key={product.id} className="bg-white rounded-2xl p-4 border border-[#e8e6e1]">
                <div className="flex items-start justify-between mb-2">
                  <button
                    onClick={() => openEdit(product)}
                    className="p-1.5 rounded-lg hover:bg-[#f3f1ed] transition"
                    aria-label="ویرایش"
                  >
                    <Pencil className="w-4 h-4 text-[#d4a536]" />
                  </button>
                  <div className="text-right">
                    <p className="font-semibold text-[#2d2626] text-base">{product.name}</p>
                    <p className="text-xs text-[#9a9390] mt-0.5">
                      {product.brand && <span>{product.brand}</span>}
                      {product.brand && catName && <span> • </span>}
                      {catName && <span>دسته: {catName}</span>}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#f3f1ed] pt-2 mb-2">
                  <div className="flex justify-between text-xs text-[#9a9390]">
                    <span>{product.sku ? `SKU: ${product.sku}` : "فاقد کد SKU"}</span>
                    <span>بارکد کالا: {product.barcode ?? "فاقد بارکد"}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#9a9390] mt-1">
                    <span>واحد شمارش: {product.unit}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${badge.className}`}>
                      {badge.label}
                    </span>
                    <span className="text-sm font-medium text-[#2d2626]">
                      موجودی: {formatPrice(product.stock)} {product.unit}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#9a9390]">خرید: {formatPrice(product.buyPrice)} تومان</p>
                    <p className="text-sm font-bold text-[#d4a536]">فروش: {formatPrice(product.sellPrice)} تومان</p>
                  </div>
                </div>

                {deleteConfirmId === product.id ? (
                  <div className="mt-3 flex items-center gap-2 justify-end border-t border-[#f3f1ed] pt-3">
                    <p className="text-xs text-[#9a9390] ml-auto">حذف این کالا؟</p>
                    <button
                      onClick={() => setDeleteConfirmId(null)}
                      className="px-3 py-1.5 rounded-xl bg-[#f3f1ed] text-xs text-[#2d2626] hover:bg-[#e8e6e1] transition"
                    >
                      انصراف
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="px-3 py-1.5 rounded-xl bg-red-500 text-xs text-white hover:bg-red-600 transition"
                    >
                      حذف
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setDeleteConfirmId(product.id)}
                    className="mt-3 w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs text-[#9a9390] hover:text-red-500 hover:bg-red-50 transition border-t border-[#f3f1ed] pt-3"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    حذف کالا
                  </button>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* FAB */}
      <button
        onClick={openAdd}
        className="fixed bottom-24 left-4 bg-[#d4a536] text-white rounded-2xl px-5 py-3.5 flex items-center gap-2 shadow-lg hover:bg-[#c4952a] active:scale-95 transition z-30"
        aria-label="افزودن کالا به انبار"
      >
        <Plus className="w-5 h-5" />
        <span className="text-sm font-semibold">افزودن کالا به انبار</span>
      </button>

      {/* Add/Edit product modal */}
      {(modalMode === "add" || modalMode === "edit") && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-end" onClick={closeModal}>
          <div
            className="bg-white w-full rounded-t-3xl p-5 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <button onClick={closeModal} className="p-2 rounded-xl hover:bg-[#f3f1ed] transition">
                <X className="w-5 h-5 text-[#9a9390]" />
              </button>
              <h2 className="text-base font-bold text-[#2d2626]">
                {modalMode === "add" ? "افزودن کالا به انبار" : "ویرایش کالا"}
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              {[
                { label: "نام کالا *", field: "name", placeholder: "مثال: لامپ LED 7 وات" },
                { label: "برند / مارک", field: "brand", placeholder: "مثال: فیلیپس" },
                { label: "کد SKU", field: "sku", placeholder: "کد داخلی کالا" },
                { label: "بارکد", field: "barcode", placeholder: "بارکد روی محصول" },
              ].map(({ label, field, placeholder }) => (
                <div key={field} className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-[#2d2626] text-right">{label}</label>
                  <input
                    type="text"
                    value={form[field as keyof typeof form]}
                    onChange={(e) => updateForm(field, e.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-[#f3f1ed] rounded-xl px-4 py-3 text-sm text-right text-[#2d2626] placeholder-[#9a9390] outline-none focus:ring-2 focus:ring-[#d4a536] transition"
                  />
                </div>
              ))}

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-[#2d2626] text-right">دسته‌بندی</label>
                <select
                  value={form.categoryId}
                  onChange={(e) => updateForm("categoryId", e.target.value)}
                  className="w-full bg-[#f3f1ed] rounded-xl px-4 py-3 text-sm text-right text-[#2d2626] outline-none focus:ring-2 focus:ring-[#d4a536] transition"
                >
                  <option value="">بدون دسته‌بندی</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-[#2d2626] text-right">واحد شمارش</label>
                <select
                  value={form.unit}
                  onChange={(e) => updateForm("unit", e.target.value)}
                  className="w-full bg-[#f3f1ed] rounded-xl px-4 py-3 text-sm text-right text-[#2d2626] outline-none focus:ring-2 focus:ring-[#d4a536] transition"
                >
                  {["عدد", "متر", "کیلوگرم", "بسته", "جفت", "رول"].map((u) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "قیمت خرید (تومان) *", field: "buyPrice" },
                  { label: "قیمت فروش (تومان) *", field: "sellPrice" },
                  { label: "موجودی اولیه", field: "stock" },
                  { label: "حداقل موجودی", field: "minStock" },
                ].map(({ label, field }) => (
                  <div key={field} className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-[#2d2626] text-right">{label}</label>
                    <input
                      type="number"
                      value={form[field as keyof typeof form]}
                      onChange={(e) => updateForm(field, e.target.value)}
                      min="0"
                      dir="ltr"
                      className="w-full bg-[#f3f1ed] rounded-xl px-3 py-3 text-sm text-left text-[#2d2626] placeholder-[#9a9390] outline-none focus:ring-2 focus:ring-[#d4a536] transition"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-[#2d2626] text-right">توضیحات</label>
                <textarea
                  value={form.description}
                  onChange={(e) => updateForm("description", e.target.value)}
                  placeholder="توضیحات اضافی..."
                  rows={2}
                  className="w-full bg-[#f3f1ed] rounded-xl px-4 py-3 text-sm text-right text-[#2d2626] placeholder-[#9a9390] outline-none focus:ring-2 focus:ring-[#d4a536] transition resize-none"
                />
              </div>
            </div>

            {error && (
              <div className="mt-3 text-sm text-red-500 bg-red-50 rounded-xl px-4 py-3 text-center">
                {error}
              </div>
            )}

            <button
              onClick={handleSave}
              disabled={isPending}
              className="mt-5 w-full bg-[#d4a536] text-white font-semibold py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#c4952a] transition disabled:opacity-60"
            >
              {isPending ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Check className="w-5 h-5" />
                  <span>{modalMode === "add" ? "ذخیره کالا" : "بروزرسانی کالا"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Add category modal */}
      {modalMode === "addCategory" && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-end" onClick={() => setModalMode(null)}>
          <div
            className="bg-white w-full rounded-t-3xl p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <button onClick={() => setModalMode(null)} className="p-2 rounded-xl hover:bg-[#f3f1ed] transition">
                <X className="w-5 h-5 text-[#9a9390]" />
              </button>
              <h2 className="text-base font-bold text-[#2d2626]">افزودن دسته‌بندی جدید</h2>
            </div>
            <div className="flex flex-col gap-3">
              {categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-2">
                  {categories.map((c) => (
                    <span key={c.id} className="px-3 py-1.5 rounded-xl bg-[#f3f1ed] text-sm text-[#2d2626]">
                      {c.name}
                    </span>
                  ))}
                </div>
              )}
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="نام دسته‌بندی جدید..."
                className="w-full bg-[#f3f1ed] rounded-xl px-4 py-3 text-sm text-right text-[#2d2626] placeholder-[#9a9390] outline-none focus:ring-2 focus:ring-[#d4a536] transition"
              />
              <button
                onClick={handleAddCategory}
                disabled={isPending || !newCategoryName.trim()}
                className="w-full bg-[#d4a536] text-white font-semibold py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#c4952a] transition disabled:opacity-60"
              >
                <Plus className="w-5 h-5" />
                <span>ایجاد دسته‌بندی</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
