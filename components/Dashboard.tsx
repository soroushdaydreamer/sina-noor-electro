import { Cloud, RefreshCw } from 'lucide-react'
import { Card, CardContent } from './Card'
import StatCard from './StatCard'
import UserCard from './UserCard'

export default function Dashboard() {
  const stats = [
    {
      title: 'فروش امروز',
      value: '0',
      icon: 'TrendingUp',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-500',
    },
    {
      title: 'سود امروز',
      value: '0',
      icon: 'TrendingUp',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-500',
    },
    {
      title: 'فاکتورهای امروز',
      value: '0',
      icon: 'FileText',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-500',
    },
    {
      title: 'کالاهای کم موجود',
      value: '6',
      icon: 'AlertTriangle',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-500',
    },
  ]

  const summaryItems = [
    {
      label: 'تعداد کالاها',
      value: '62',
      icon: 'Package',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-500',
      suffix: 'ردیف کالا',
    },
    {
      label: 'ارزش کل انبار',
      value: '162,318,150',
      icon: 'Building2',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-500',
      suffix: 'تومان',
    },
    {
      label: 'موجودی صندوق',
      value: '0',
      icon: 'Wallet',
      bgColor: 'bg-teal-50',
      iconColor: 'text-teal-500',
      suffix: 'تومان',
    },
  ]

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      {/* User Card */}
      <UserCard />

      {/* Title */}
      <h3 className="text-primary text-lg font-semibold mt-6 mb-4">آموزش در یک نگاه</h3>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Summary Title */}
      <h3 className="text-primary text-lg font-semibold mt-8 mb-4">خلاصه وضعیت کسب‌وکار</h3>

      {/* Summary Items */}
      <div className="space-y-3">
        {summaryItems.map((item, index) => (
          <Card key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-lg ${item.bgColor}`}>
                {item.icon === 'Package' && (
                  <svg
                    className={`w-6 h-6 ${item.iconColor}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 7l-8-4-8 4m16 0l-8 4m0 0L4 7m8 4v10l8-4v-10"
                    />
                  </svg>
                )}
                {item.icon === 'Building2' && (
                  <svg
                    className={`w-6 h-6 ${item.iconColor}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                )}
                {item.icon === 'Wallet' && (
                  <svg
                    className={`w-6 h-6 ${item.iconColor}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V5a3 3 0 00-3-3H6a3 3 0 00-3 3v11a3 3 0 003 3z"
                    />
                  </svg>
                )}
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.suffix}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-primary font-semibold">{item.value}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
