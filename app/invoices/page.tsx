import AppLayout from '../app-layout'
import { Card } from '@/components/Card'

export default function InvoicesPage() {
  return (
    <AppLayout>
      <div className="w-full max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-foreground mb-6">صدور فاکتورهای فروش مشتری</h1>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['همه', 'اجازه پیدا', 'حقوق و دستمزد', 'برق و فیش', 'اینترنت'].map((tab) => (
            <button
              key={tab}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                tab === 'همه'
                  ? 'bg-secondary text-secondary-foreground'
                  : 'border border-border text-foreground hover:border-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Empty State */}
        <Card className="text-center py-12">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
            />
          </svg>
          <p className="text-muted-foreground">فاکتوری ثبت شده است</p>
        </Card>
      </div>
    </AppLayout>
  )
}
