"use client"

import { useState, useTransition } from "react"
import { Plus, Search, ShoppingCart, X, Minus, FileText, Receipt } from "lucide-react"
import { type Invoice, type Product, type Customer } from "@/lib/db/schema"
import { createInvoice, getInvoices } from "@/app/actions/invoices"

interface Props {
  initialInvoices: Invoice[]
  products: Product[]
  customers: Customer[]
}

interface CartItem {
  product: Product
  quantity: number
  unitPrice: number
}

function formatPrice(n: number | string) {
  return new Intl.NumberFormat("fa-IR").format(Number(n))
}

function formatDate(d: Date | string) {
  return new Date(d).toLocaleDateString("fa-IR", { year: "numeric", month: "2-digit", day: "2-digit" })
}

export default function InvoicesClient({ initialInvoices, products, customers }: Props) {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices)
  const [showPOS, setShowPOS] = useState(false)
  const [invoiceType, setInvoiceType] = useState<"sale" | "proforma">("sale")
  const [cart, setCart] = useState<CartItem[]>([])
  const [productSearch, setProductSearch] = useState("")
  const [customerName, setCustomerName] = useState("")
  const [discount, setDiscount] = useState("")
  const [notes, setNotes] = useState("")
  const [isPending, startTransition] = useTransition()
  const [successMsg, setSuccessMsg] = useState("")

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      (p.sku ?? "").toLowerCase().includes(productSearch.toLowerCase())
  )

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, { product, quantity: 1, unitPrice: Number(product.sellPrice) }]
    })
    setProductSearch("")
  }

  function changeQty(productId: number, delta: number) {
    setCart((prev) =>
      prev
        .map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    )
  }

  function removeFromCart(productId: number) {
    setCart((prev) => prev.filter((i) => i.product.id !== productId))
  }

  const totalAmount = cart.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0)
  const discountAmount = Number(discount) || 0
  const finalAmount = totalAmount - discountAmount

  function openNewInvoice() {
    setCart([])
    setCustomerName("")
    setDiscount("")
    setNotes("")
    setProductSearch("")
    setShowPOS(true)
  }

  async function handleSubmitInvoice() {
    if (cart.length === 0) return
    startTransition(async () => {
      await createInvoice({
        type: invoiceType,
        customerName: customerName || undefined,
        discountAmount,
        notes: notes || undefined,
        items: cart.map((i) => ({
          productId: i.product.id,
          productName: i.product.name,
          productSku: i.product.sku ?? undefined,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
        })),
      })
      const updated = await getInvoices()
      setInvoices(updated)
      setShowPOS(false)
      setCart([])
      setSuccessMsg("فاکتور با موفقیت صادر شد")
      setTimeout(() => setSuccessMsg(""), 3000)
    })
  }

  return (
    <div className="flex flex-col pb-4">
      {/* Header */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <button
          onClick={openNewInvoice}
          className="p-2 rounded-xl bg-[#d4a536] hover:bg-[#c4952a] transition"
          aria-label="فاکتور جدید"
        >
          <Plus className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-base font-bold text-[#2d2626]">صدور فاکتور فروش مشتری</h1>
      </div>

      {successMsg && (
        <div className="mx-4 mb-3 bg-green-50 text-green-700 text-sm rounded-xl px-4 py-3 text-center font-medium">
          {successMsg}
        </div>
      )}

      {/* Invoice list */}
      {invoices.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center px-8">
          <div className="w-16 h-16 rounded-2xl bg-[#f3f1ed] flex items-center justify-center mb-4">
            <FileText className="w-7 h-7 text-[#9a9390]" />
          </div>
          <p className="text-sm text-[#9a9390]">فاکتوری ثبت نشده است</p>
          <p className="text-xs text-[#9a9390] mt-1">برای صدور فاکتور، دکمه + را بزنید</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 px-4">
          {invoices.map((inv) => (
            <div key={inv.id} className="bg-white rounded-2xl p-4 border border-[#e8e6e1]">
              <div className="flex items-start justify-between mb-2">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  inv.type === "sale" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                }`}>
                  {inv.type === "sale" ? "فاکتور فروش" : "پیش‌فاکتور"}
                </span>
                <div className="text-right">
                  <p className="text-sm font-semibold text-[#2d2626]">{inv.invoiceNumber}</p>
                  {inv.customerName && (
                    <p className="text-xs text-[#9a9390] mt-0.5">{inv.customerName}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#9a9390]">{formatDate(inv.createdAt)}</p>
                <p className="text-base font-bold text-[#d4a536]">{formatPrice(inv.finalAmount)} تومان</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FAB */}
      <button
        onClick={openNewInvoice}
        className="fixed bottom-24 left-4 bg-[#d4a536] text-white rounded-2xl px-5 py-3.5 flex items-center gap-2 shadow-lg hover:bg-[#c4952a] active:scale-95 transition z-30"
      >
        <Plus className="w-5 h-5" />
        <span className="text-sm font-semibold">فاکتور جدید</span>
      </button>

      {/* POS Modal */}
      {showPOS && (
        <div className="fixed inset-0 bg-[#f8f7f4] z-50 flex flex-col overflow-hidden">
          {/* POS Header */}
          <div className="flex items-center justify-between px-4 pt-4 pb-3 bg-white border-b border-[#e8e6e1] shrink-0">
            <button onClick={() => setShowPOS(false)} className="p-2 rounded-xl hover:bg-[#f3f1ed] transition">
              <X className="w-5 h-5 text-[#9a9390]" />
            </button>
            <h2 className="text-base font-bold text-[#2d2626]">صدور فاکتور فروش مشتری</h2>
          </div>

          <div className="flex-1 overflow-y-auto">
            {/* Invoice type toggle */}
            <div className="px-4 py-3 bg-white mb-2">
              <p className="text-xs text-[#9a9390] text-right mb-2">نوع سند</p>
              <div className="flex gap-2 bg-[#f3f1ed] rounded-2xl p-1">
                <button
                  onClick={() => setInvoiceType("proforma")}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition flex items-center justify-center gap-2 ${
                    invoiceType === "proforma"
                      ? "bg-white text-[#2d2626] shadow-sm"
                      : "text-[#9a9390]"
                  }`}
                >
                  <Receipt className="w-4 h-4" />
                  پیش‌فاکتور
                </button>
                <button
                  onClick={() => setInvoiceType("sale")}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition flex items-center justify-center gap-2 ${
                    invoiceType === "sale"
                      ? "bg-[#d4a536] text-white shadow-sm"
                      : "text-[#9a9390]"
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  فاکتور فروش
                </button>
              </div>
            </div>

            {/* Cart section */}
            <div className="px-4 py-3 bg-white mb-2">
              <div className="flex items-center justify-between mb-3">
                <button
                  onClick={() => setProductSearch((s) => s ? "" : " ")}
                  className="text-xs text-[#d4a536] border border-[#d4a536] rounded-xl px-3 py-1.5 hover:bg-[#fffbeb] transition"
                >
                  + افزودن دستی کالا
                </button>
                <p className="text-sm font-semibold text-[#d4a536]">۱. اقلام و سبد فاکتور فروش</p>
              </div>

              {/* Product search */}
              <div className="flex items-center gap-2 bg-[#f3f1ed] rounded-2xl px-4 py-3 mb-3">
                <Search className="w-4 h-4 text-[#9a9390] shrink-0" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="جستجوی سریع کالا جهت افزودن"
                  className="flex-1 bg-transparent text-sm text-right text-[#2d2626] placeholder-[#9a9390] outline-none"
                />
              </div>

              {/* Product search results */}
              {productSearch.trim() && (
                <div className="flex flex-col gap-1.5 mb-3 max-h-48 overflow-y-auto">
                  {filteredProducts.length === 0 ? (
                    <p className="text-xs text-[#9a9390] text-center py-3">کالایی یافت نشد</p>
                  ) : (
                    filteredProducts.slice(0, 8).map((p) => (
                      <button
                        key={p.id}
                        onClick={() => addToCart(p)}
                        className="flex items-center justify-between bg-[#fffbeb] border border-[#d4a536]/30 rounded-xl px-3 py-2.5 hover:bg-[#fffadc] transition text-right"
                      >
                        <span className="text-sm font-bold text-[#d4a536]">{formatPrice(p.sellPrice)} ت</span>
                        <div>
                          <p className="text-sm text-[#2d2626]">{p.name}</p>
                          <p className="text-xs text-[#9a9390]">موجودی: {p.stock} {p.unit}</p>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              )}

              {/* Cart items */}
              {cart.length === 0 ? (
                <div className="flex flex-col items-center py-8 text-[#9a9390]">
                  <ShoppingCart className="w-12 h-12 mb-3 opacity-30" />
                  <p className="text-sm">سبد اقلام فاکتور خالی است. کالایی اضافه یا اسکن نمایید.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex items-center justify-between bg-[#f8f7f4] rounded-xl px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <button onClick={() => removeFromCart(item.product.id)} className="p-1 rounded-lg hover:bg-red-50 text-[#9a9390] hover:text-red-500 transition">
                          <X className="w-3.5 h-3.5" />
                        </button>
                        <div className="flex items-center gap-1 bg-white rounded-xl border border-[#e8e6e1]">
                          <button onClick={() => changeQty(item.product.id, -1)} className="p-1.5 hover:bg-[#f3f1ed] transition rounded-r-xl">
                            <Minus className="w-3 h-3 text-[#9a9390]" />
                          </button>
                          <span className="text-sm font-bold text-[#2d2626] w-7 text-center">{item.quantity}</span>
                          <button onClick={() => changeQty(item.product.id, 1)} className="p-1.5 hover:bg-[#f3f1ed] transition rounded-l-xl">
                            <Plus className="w-3 h-3 text-[#9a9390]" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-[#2d2626]">{item.product.name}</p>
                        <p className="text-xs text-[#d4a536] font-semibold">{formatPrice(item.quantity * item.unitPrice)} تومان</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Summary section */}
            {cart.length > 0 && (
              <div className="px-4 py-3 bg-white mb-2">
                <p className="text-sm font-semibold text-[#d4a536] text-right mb-3">۲. خلاصه وضعیت زنده اقلام فاکتور</p>
                <div className="flex flex-col gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#2d2626]">{formatPrice(cart.reduce((s, i) => s + i.quantity, 0))} عدد</span>
                    <span className="text-[#9a9390]">مجموع کل واحد تعداد:</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#2d2626]">{cart.length} قلم کالا</span>
                    <span className="text-[#9a9390]">تعداد ردیف اقلام:</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#2d2626]">{formatPrice(totalAmount)} تومان</span>
                    <span className="text-[#9a9390]">جمع جزء قبل از تخفیف:</span>
                  </div>
                </div>

                {/* Discount */}
                <div className="flex items-center gap-2 mt-3">
                  <input
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    placeholder="0"
                    min="0"
                    dir="ltr"
                    className="flex-1 bg-[#f3f1ed] rounded-xl px-3 py-2.5 text-sm text-left outline-none focus:ring-2 focus:ring-[#d4a536] transition"
                  />
                  <span className="text-sm text-[#9a9390]">تخفیف کل (تومان):</span>
                </div>

                {/* Customer */}
                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="نام مشتری (اختیاری)"
                    className="flex-1 bg-[#f3f1ed] rounded-xl px-3 py-2.5 text-sm text-right placeholder-[#9a9390] outline-none focus:ring-2 focus:ring-[#d4a536] transition"
                  />
                  <span className="text-sm text-[#9a9390]">مشتری:</span>
                </div>

                {/* Final amount */}
                <div className="mt-3 bg-[#e8e0f4] rounded-xl px-4 py-3 flex items-center justify-between">
                  <p className="text-xl font-bold text-[#d4a536]">{formatPrice(finalAmount)} تومان</p>
                  <p className="text-sm text-[#7c5cbf]">مبلغ خالص نهایی قابل پرداخت</p>
                </div>
              </div>
            )}
          </div>

          {/* Submit button */}
          <div className="px-4 py-4 bg-white border-t border-[#e8e6e1] shrink-0">
            <button
              onClick={handleSubmitInvoice}
              disabled={cart.length === 0 || isPending}
              className="w-full bg-[#d4a536] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#c4952a] transition disabled:opacity-50 text-base"
            >
              {isPending ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Receipt className="w-5 h-5" />
                  <span>صدور فاکتور</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
