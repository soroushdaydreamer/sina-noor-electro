"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import { Zap, Eye, EyeOff, LogIn, UserPlus } from "lucide-react"

interface AuthFormProps {
  mode: "sign-in" | "sign-up"
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      if (mode === "sign-up") {
        const res = await authClient.signUp.email({ name, email, password })
        if (res.error) { setError(res.error.message ?? "خطا در ثبت‌نام"); setLoading(false); return }
      } else {
        const res = await authClient.signIn.email({ email, password })
        if (res.error) { setError(res.error.message ?? "ایمیل یا رمز عبور اشتباه است"); setLoading(false); return }
      }
      router.push("/")
      router.refresh()
    } catch {
      setError("خطایی رخ داد. دوباره تلاش کنید.")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f7f4] flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <div className="mb-8 flex flex-col items-center gap-3">
        <div className="w-16 h-16 rounded-2xl bg-[#d4a536] flex items-center justify-center shadow-lg">
          <Zap className="w-8 h-8 text-white" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#2d2626]">سینانور الکترو</h1>
          <p className="text-sm text-[#9a9390] mt-1">سیستم مدیریت انبار و فروشگاه</p>
        </div>
      </div>

      {/* Card */}
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm border border-[#e8e6e1] p-6">
        <h2 className="text-lg font-semibold text-[#2d2626] mb-1">
          {mode === "sign-in" ? "ورود به حساب" : "ایجاد حساب جدید"}
        </h2>
        <p className="text-sm text-[#9a9390] mb-5">
          {mode === "sign-in"
            ? "با ایمیل و رمز عبور وارد شوید"
            : "اطلاعات خود را وارد کنید"}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {mode === "sign-up" && (
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-[#2d2626]">نام کامل</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="نام و نام خانوادگی"
                required
                className="w-full bg-[#f3f1ed] rounded-xl px-4 py-3 text-sm text-[#2d2626] placeholder-[#9a9390] outline-none focus:ring-2 focus:ring-[#d4a536] transition"
              />
            </div>
          )}

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-[#2d2626]">ایمیل</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              required
              dir="ltr"
              className="w-full bg-[#f3f1ed] rounded-xl px-4 py-3 text-sm text-[#2d2626] placeholder-[#9a9390] outline-none focus:ring-2 focus:ring-[#d4a536] transition text-left"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-[#2d2626]">رمز عبور</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="حداقل ۸ کاراکتر"
                required
                minLength={8}
                dir="ltr"
                className="w-full bg-[#f3f1ed] rounded-xl px-4 py-3 pr-11 text-sm text-[#2d2626] placeholder-[#9a9390] outline-none focus:ring-2 focus:ring-[#d4a536] transition text-left"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9a9390] hover:text-[#2d2626] transition"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-sm text-red-500 bg-red-50 rounded-xl px-4 py-3 text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#d4a536] hover:bg-[#c4952a] text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : mode === "sign-in" ? (
              <>
                <LogIn className="w-4 h-4" />
                <span>ورود</span>
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                <span>ثبت‌نام</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-5 text-center text-sm text-[#9a9390]">
          {mode === "sign-in" ? (
            <>
              حساب ندارید؟{" "}
              <a href="/sign-up" className="text-[#d4a536] font-medium hover:underline">
                ثبت‌نام کنید
              </a>
            </>
          ) : (
            <>
              حساب دارید؟{" "}
              <a href="/sign-in" className="text-[#d4a536] font-medium hover:underline">
                وارد شوید
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
