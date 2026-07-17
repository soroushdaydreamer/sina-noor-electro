import AppLayout from '../app-layout'
import { Card } from '@/components/Card'

export default function SettingsPage() {
  return (
    <AppLayout>
      <div className="w-full max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-foreground mb-6">تنظیمات</h1>

        <div className="space-y-4">
          <Card className="flex items-center justify-between cursor-pointer hover:bg-background transition-colors">
            <svg
              className="w-5 h-5 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <div>
              <h3 className="font-medium text-foreground">حساب کاربری</h3>
              <p className="text-xs text-muted-foreground">مدیریت اطلاعات حساب</p>
            </div>
          </Card>

          <Card className="flex items-center justify-between cursor-pointer hover:bg-background transition-colors">
            <svg
              className="w-5 h-5 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <div>
              <h3 className="font-medium text-foreground">اطلاعیه‌ها</h3>
              <p className="text-xs text-muted-foreground">مدیریت تنظیمات اطلاعیه</p>
            </div>
          </Card>

          <Card className="flex items-center justify-between cursor-pointer hover:bg-background transition-colors">
            <svg
              className="w-5 h-5 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <div>
              <h3 className="font-medium text-foreground">امنیت</h3>
              <p className="text-xs text-muted-foreground">رمز عبور و امنیت حساب</p>
            </div>
          </Card>

          <Card className="flex items-center justify-between cursor-pointer hover:bg-background transition-colors">
            <svg
              className="w-5 h-5 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <div>
              <h3 className="font-medium text-foreground">درباره</h3>
              <p className="text-xs text-muted-foreground">اطلاعات برنامه و نسخه</p>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
