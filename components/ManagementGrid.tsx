import { Card } from './Card'
import { TrendingUp, BarChart3, Building2, Flame, Users, Boxes } from 'lucide-react'

const managementItems = [
  {
    title: 'گزارش فروش',
    description: 'تحلیل درآمدهای حاصل از فاکتورها و...',
    icon: TrendingUp,
    bgColor: 'bg-green-50',
    iconColor: 'text-green-500',
  },
  {
    title: 'سود و زیان',
    description: 'برآورد سود ناخالص و خالص درون دوره صنف',
    icon: BarChart3,
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  {
    title: 'گزارش موجودی انبار',
    description: 'موجودی کل انبار به همراه ارزش مالی',
    icon: Building2,
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  {
    title: 'محصولات پرفروش',
    description: 'لیست محصولات پرتقاضا و پرفروش',
    icon: Flame,
    bgColor: 'bg-yellow-50',
    iconColor: 'text-yellow-500',
  },
  {
    title: 'مشتریان',
    description: 'حسابداری، سوابق و پیشنهادهای خریداران',
    icon: Users,
    bgColor: 'bg-teal-50',
    iconColor: 'text-teal-500',
  },
  {
    title: 'دسته‌بندی‌ها',
    description: 'مدیریت دسته‌بندی‌های محصولات',
    icon: Boxes,
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-500',
  },
]

export default function ManagementGrid() {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-2">مدیریت سیستم صنف</h1>
        <input
          type="text"
          placeholder="نام بخش یا کلیدی را بنویسید..."
          className="w-full px-4 py-3 pr-10 rounded-full border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {managementItems.map((item, index) => {
          const Icon = item.icon
          return (
            <button
              key={index}
              className="text-right hover:shadow-md transition-shadow"
            >
              <Card className="h-full flex flex-col gap-3">
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-lg ${item.bgColor}`}>
                    <Icon size={24} className={item.iconColor} strokeWidth={1.5} />
                  </div>
                  <svg
                    className="w-5 h-5 text-muted-foreground"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                </div>
              </Card>
            </button>
          )
        })}
      </div>
    </div>
  )
}
