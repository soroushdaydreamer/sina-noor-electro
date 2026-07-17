"use client"

import { useRouter } from "next/navigation"
import {
  TrendingUp,
  FileText,
  AlertTriangle,
  Package,
  Warehouse,
  Wallet,
  RefreshCw,
  LogOut,
  Cloud,
  Calendar,
  Clock,
} from "lucide-react"
import { authClient } from "@/lib/auth-client"
import { useEffect, useState } from "react"

interface Props {
  user: { name: string; email: string }
  productCount: number
  warehouseValue: number
  lowStockCount: number
  todaySales: number
  todayInvoiceCount: number
}

function formatPrice(n: number) {
  return new Intl.NumberFormat("fa-IR").format(n)
}

function usePersianDateTime() {
  const [dateStr, setDateStr] = useState("")
  const [timeStr, setTimeStr] = useState("")
  useEffect(() => {
    function tick() {
      const now = new Date()
      setDateStr(now.toLocaleDateString("fa-IR", { year: "numeric", month: "2-digit", day: "2-digit" }))
      setTimeStr(now.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return { dateStr, timeStr }
}

export default function Dashboard({ user, productCount, warehouseValue, lowStockCount, todaySales, todayInvoiceCount }: Props) {
  const router = useRouter()
  const { dateStr, timeStr } = usePersianDateTime()

  async function handleSignOut() {
    await authClient.signOut()
    router.push("/sign-in")
    router.refresh()
  }

  return (
    <div className="flex flex-col gap-4 pb-4">
      {/* Greeting card */}
      <div className="bg-[#e8e0f4] rounded-2xl p-4 mx-4 mt-4">
        <div className="flex items-start justify-between mb-1">
          <Cloud className="w-5 h-5 text-[#7c5cbf] opacity-60" />
          <p className="text-sm text-[#7c5cbf]">عصر بخیر، مدیر گرامی</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <button onClick={() => router.refresh()} className="p-1.5 rounded-lg hover:bg-white/40 transition" aria-label="بارگذاری مجدد">
              <RefreshCw className="w-4 h-4 text-[#7c5cbf]" />
            </button>
            <button onClick={handleSignOut} className="p-1.5 rounded-lg hover:bg-white/40 transition" aria-label="خروج">
              <LogOut className="w-4 h-4 text-[#7c5cbf]" />
            </button>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-[#2d2626]">فروشگاه سینانور</p>
            <p className="text-xs text-[#7c5cbf] mt-0.5">سیستم مدیریت هوشمند انبار و تراز مالی الکتریک</p>
          </div>
        </div>
        <div className="border-t border-[#c9b8e8] my-3" />
        <div className="flex items-center justify-between text-sm text-[#7c5cbf]">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span dir="ltr">{timeStr}</span>
            <span className="text-xs opacity-70">:ساعت</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs opacity-70">:تاریخ</span>
            <span>{dateStr}</span>
            <Calendar className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Section heading */}
      <p className="text-base font-semibold text-[#d4a536] text-right px-4">امروز در یک نگاه</p>

      {/* Today stats */}
      <div className="grid grid-cols-2 gap-3 px-4">
        <div className="bg-[#f0fdf4] rounded-2xl p-4 flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <TrendingUp className="w-5 h-5 text-[#22c55e]" />
            <p className="text-sm text-[#22c55e]">فروش امروز</p>
          </div>
          <p className="text-xl font-bold text-[#2d2626] text-right mt-1">{formatPrice(todaySales)}</p>
          <p className="text-xs text-[#9a9390] text-right">تومان</p>
        </div>
        <div className="bg-[#fffbeb] rounded-2xl p-4 flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <TrendingUp className="w-5 h-5 text-[#d4a536]" />
            <p className="text-sm text-[#d4a536]">سود امروز</p>
          </div>
          <p className="text-xl font-bold text-[#2d2626] text-right mt-1">0</p>
          <p className="text-xs text-[#9a9390] text-right">تومان</p>
        </div>
        <div className="bg-[#fff7ed] rounded-2xl p-4 flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <FileText className="w-5 h-5 text-[#f97316]" />
            <p className="text-sm text-[#f97316]">فاکتورهای امروز</p>
          </div>
          <p className="text-xl font-bold text-[#2d2626] text-right mt-1">{todayInvoiceCount}</p>
          <p className="text-xs text-[#9a9390] text-right">فاکتور</p>
        </div>
        <div className="bg-[#fef2f2] rounded-2xl p-4 flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <AlertTriangle className="w-5 h-5 text-[#ef4444]" />
            <p className="text-sm text-[#ef4444]">کالاهای کم موجود</p>
          </div>
          <p className="text-xl font-bold text-[#ef4444] text-right mt-1">{lowStockCount}</p>
          <p className="text-xs text-[#9a9390] text-right">کالا</p>
        </div>
      </div>

      {/* Business summary */}
      <p className="text-sm font-semibold text-[#2d2626] text-right px-4 mt-1">خلاصه وضعیت کسب‌وکار</p>
      <div className="flex flex-col gap-2 px-4">
        <button
          onClick={() => router.push("/warehouse")}
          className="bg-white rounded-2xl px-4 py-3 flex items-center justify-between w-full hover:bg-[#fafaf9] transition"
        >
          <div className="flex items-center gap-2 text-[#d4a536]">
            <span className="text-sm font-bold">{productCount} ردیف کالا</span>
            <span className="text-base">←</span>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-sm text-[#2d2626]">تعداد کالاها</p>
            <div className="w-9 h-9 rounded-xl bg-[#ede9fe] flex items-center justify-center">
              <Package className="w-4 h-4 text-[#7c5cbf]" />
            </div>
          </div>
        </button>
        <button
          onClick={() => router.push("/warehouse")}
          className="bg-white rounded-2xl px-4 py-3 flex items-center justify-between w-full hover:bg-[#fafaf9] transition"
        >
          <div className="flex items-center gap-2 text-[#d4a536]">
            <span className="text-sm font-bold">{formatPrice(warehouseValue)} تومان</span>
            <span className="text-base">←</span>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-sm text-[#2d2626]">ارزش کل انبار</p>
            <div className="w-9 h-9 rounded-xl bg-[#dbeafe] flex items-center justify-center">
              <Warehouse className="w-4 h-4 text-[#3b82f6]" />
            </div>
          </div>
        </button>
        <button
          onClick={() => router.push("/invoices")}
          className="bg-white rounded-2xl px-4 py-3 flex items-center justify-between w-full hover:bg-[#fafaf9] transition"
        >
          <div className="flex items-center gap-2 text-[#d4a536]">
            <span className="text-sm font-bold">0 تومان</span>
            <span className="text-base">←</span>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-sm text-[#2d2626]">موجودی صندوق</p>
            <div className="w-9 h-9 rounded-xl bg-[#dcfce7] flex items-center justify-center">
              <Wallet className="w-4 h-4 text-[#22c55e]" />
            </div>
          </div>
        </button>
      </div>
    </div>
  )
}
