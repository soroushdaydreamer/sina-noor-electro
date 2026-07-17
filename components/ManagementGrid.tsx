"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  TrendingUp, BarChart3, Warehouse, Flame, Users, Boxes,
  Search, ChevronLeft, Truck, AlertTriangle,
} from "lucide-react"

const managementItems = [
  {
    title: "گزارش فروش",
    description: "تحلیل درآمدهای حاصل از فاکتورها و فر...",
    icon: BarChart3,
    bg: "bg-green-50",
    iconColor: "text-green-600",
    href: "/invoices",
  },
  {
    title: "سود و زیان",
    description: "برآورد سود ناخالص و خالص دوره صنف",
    icon: TrendingUp,
    bg: "bg-blue-50",
    iconColor: "text-blue-600",
    href: "#",
  },
  {
    title: "گزارش موجودی انبار",
    description: "موجودی کل انبار به همراه ارزش مالی",
    icon: Warehouse,
    bg: "bg-sky-50",
    iconColor: "text-sky-600",
    href: "/warehouse",
  },
  {
    title: "محصولات پرفروش",
    description: "لیست محصولات با بیشترین تقاضا و خر...",
    icon: Flame,
    bg: "bg-orange-50",
    iconColor: "text-orange-500",
    href: "#",
  },
  {
    title: "مشتریان",
    description: "حسابداری، سوابق و پرونده‌های خریداران",
    icon: Users,
    bg: "bg-teal-50",
    iconColor: "text-teal-600",
    href: "/customers",
  },
  {
    title: "کالاهای کم موجود",
    description: "هشدار اتمام موجودی و کسری انبار",
    icon: AlertTriangle,
    bg: "bg-red-50",
    iconColor: "text-red-500",
    href: "/warehouse",
  },
  {
    title: "دسته‌بندی‌ها",
    description: "افزودن و ویرایش دسته‌بندی‌ها",
    icon: Boxes,
    bg: "bg-purple-50",
    iconColor: "text-purple-600",
    href: "/warehouse",
  },
  {
    title: "تامین‌کنندگان",
    description: "مدیریت تامین‌کنندگان و خریدهای عمده",
    icon: Truck,
    bg: "bg-indigo-50",
    iconColor: "text-indigo-500",
    href: "#",
  },
]

export default function ManagementGrid() {
  const router = useRouter()
  const [search, setSearch] = useState("")

  const filtered = managementItems.filter(
    (i) => !search || i.title.includes(search) || i.description.includes(search)
  )

  return (
    <div className="flex flex-col pb-4">
      <div className="px-4 pt-4 pb-3">
        <h1 className="text-base font-bold text-[#2d2626] text-right mb-4">مدیریت سیستم صنف</h1>
        <p className="text-xs text-[#9a9390] text-right mb-2">جستجوی امکانات</p>
        <div className="flex items-center gap-2 bg-white rounded-2xl border border-[#e8e6e1] px-4 py-3">
          <Search className="w-4 h-4 text-[#9a9390] shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="نام بخش یا کلمه کلیدی را بنویسید..."
            className="flex-1 bg-transparent text-sm text-right text-[#2d2626] placeholder-[#9a9390] outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 px-4">
        {filtered.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.title}
              onClick={() => item.href !== "#" && router.push(item.href)}
              className="bg-white rounded-2xl p-4 border border-[#e8e6e1] text-right flex flex-col gap-3 hover:border-[#d4a536] hover:shadow-sm transition-all active:scale-95"
            >
              <div className="flex items-start justify-between">
                <ChevronLeft className="w-4 h-4 text-[#9a9390] shrink-0 mt-0.5" />
                <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${item.iconColor}`} strokeWidth={1.8} />
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#2d2626]">{item.title}</p>
                <p className="text-xs text-[#9a9390] mt-1 leading-relaxed">{item.description}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
