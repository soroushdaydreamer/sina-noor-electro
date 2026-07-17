"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Package, FileText, Settings, Grid3x3 } from "lucide-react"

const navItems = [
  { href: "/", label: "داشبورد", icon: LayoutDashboard },
  { href: "/warehouse", label: "انبار کالا", icon: Package },
  { href: "/invoices", label: "فاکتورها", icon: FileText },
  { href: "/management", label: "مدیریت", icon: Grid3x3 },
  { href: "/settings", label: "تنظیمات", icon: Settings },
]

export default function BottomNavigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#e8e6e1] z-20">
      <div className="flex justify-around items-center h-[72px] max-w-lg mx-auto px-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-2xl transition-all ${
                isActive
                  ? "bg-[#d4a536] text-white"
                  : "text-[#9a9390] hover:text-[#2d2626]"
              }`}
            >
              <Icon size={22} strokeWidth={1.8} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
