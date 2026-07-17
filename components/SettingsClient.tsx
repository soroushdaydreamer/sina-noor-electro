"use client"

import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import {
  User, Bell, Shield, Info, ChevronLeft, LogOut, Store,
} from "lucide-react"

interface Props {
  user: { name: string; email: string }
}

const settingsItems = [
  { label: "اطلاعات فروشگاه", desc: "نام، آدرس و اطلاعات تماس", icon: Store, color: "bg-[#fffbeb]", iconColor: "text-[#d4a536]" },
  { label: "حساب کاربری", desc: "مدیریت اطلاعات حساب", icon: User, color: "bg-[#ede9fe]", iconColor: "text-[#7c5cbf]" },
  { label: "اطلاعیه‌ها", desc: "مدیریت تنظیمات اطلاعیه", icon: Bell, color: "bg-[#dbeafe]", iconColor: "text-[#3b82f6]" },
  { label: "امنیت", desc: "رمز عبور و امنیت حساب", icon: Shield, color: "bg-[#dcfce7]", iconColor: "text-[#22c55e]" },
  { label: "درباره برنامه", desc: "نسخه ۱.۰.۰ — سینانور الکترو", icon: Info, color: "bg-[#f3f4f6]", iconColor: "text-[#6b7280]" },
]

export default function SettingsClient({ user }: Props) {
  const router = useRouter()

  async function handleSignOut() {
    await authClient.signOut()
    router.push("/sign-in")
    router.refresh()
  }

  return (
    <div className="flex flex-col pb-4">
      {/* Profile card */}
      <div className="mx-4 mt-4 bg-white rounded-2xl border border-[#e8e6e1] p-4 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-[#ede9fe] flex items-center justify-center shrink-0">
          <User className="w-6 h-6 text-[#7c5cbf]" />
        </div>
        <div className="flex-1 text-right">
          <p className="text-sm font-semibold text-[#2d2626]">{user.name}</p>
          <p className="text-xs text-[#9a9390] mt-0.5" dir="ltr">{user.email}</p>
        </div>
      </div>

      {/* Settings list */}
      <div className="flex flex-col gap-2 px-4 mt-4">
        <p className="text-xs text-[#9a9390] text-right mb-1">تنظیمات</p>
        {settingsItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.label}
              className="bg-white rounded-2xl border border-[#e8e6e1] px-4 py-3 flex items-center justify-between w-full hover:border-[#d4a536] transition"
            >
              <ChevronLeft className="w-4 h-4 text-[#9a9390]" />
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-[#2d2626]">{item.label}</p>
                  <p className="text-xs text-[#9a9390]">{item.desc}</p>
                </div>
                <div className={`w-9 h-9 rounded-xl ${item.color} flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${item.iconColor}`} strokeWidth={1.8} />
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Sign out */}
      <div className="px-4 mt-4">
        <button
          onClick={handleSignOut}
          className="w-full bg-[#fef2f2] text-[#ef4444] rounded-2xl px-4 py-3 flex items-center justify-center gap-2 font-medium text-sm hover:bg-[#fee2e2] transition"
        >
          <LogOut className="w-4 h-4" />
          خروج از حساب
        </button>
      </div>

      {/* App version */}
      <p className="text-center text-xs text-[#9a9390] mt-6">سینانور الکترو — نسخه ۱.۰.۰</p>
    </div>
  )
}
