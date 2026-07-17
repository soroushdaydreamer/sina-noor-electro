import { TrendingUp, AlertTriangle } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  icon: string
  bgColor: string
  iconColor: string
}

export default function StatCard({
  title,
  value,
  icon,
  bgColor,
  iconColor,
}: StatCardProps) {
  return (
    <div className={`${bgColor} rounded-lg p-4 flex flex-col gap-2`}>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${bgColor}`}>
        {icon === 'TrendingUp' && (
          <TrendingUp size={20} className={iconColor} strokeWidth={2} />
        )}
        {icon === 'AlertTriangle' && (
          <AlertTriangle size={20} className={iconColor} strokeWidth={2} />
        )}
      </div>
      <p className="text-xs text-muted-foreground">{title}</p>
      <p className={`text-xl font-bold ${iconColor}`}>{value}</p>
    </div>
  )
}
