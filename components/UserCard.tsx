import { Cloud, RefreshCw } from 'lucide-react'
import { Card } from './Card'

export default function UserCard() {
  const now = new Date()
  const dateStr = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`
  const timeStr = now.toLocaleTimeString('fa-IR')

  return (
    <Card className="bg-secondary/20 border-secondary/30 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <Cloud size={20} className="text-primary" strokeWidth={1.5} />
          <RefreshCw size={20} className="text-primary" strokeWidth={1.5} />
        </div>
        <h1 className="text-2xl font-bold text-foreground">فروشگاه سینانور</h1>
      </div>
      <p className="text-sm text-muted-foreground">سیستم مدیریت هوشمند انبار و فروش صنایع الکتریک</p>
      <div className="flex gap-6 text-sm">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h18M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-muted-foreground">{dateStr}</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-muted-foreground">{timeStr}</span>
        </div>
      </div>
    </Card>
  )
}
