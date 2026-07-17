'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Package, FileText, Settings, Grid3x3 } from 'lucide-react'

const navItems = [
  { href: '/', label: 'داشبورد', icon: LayoutDashboard },
  { href: '/warehouse', label: 'انبار کالا', icon: Package },
  { href: '/invoices', label: 'فاکتورها', icon: FileText },
  { href: '/management', label: 'مدیریت', icon: Grid3x3 },
  { href: '/settings', label: 'تنظیمات', icon: Settings },
]

export default function BottomNavigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border">
      <div className="flex justify-around items-center h-20 max-w-2xl mx-auto px-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-3 text-xs font-medium transition-colors ${
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon size={24} strokeWidth={1.5} />
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
