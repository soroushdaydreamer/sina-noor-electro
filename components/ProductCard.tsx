import { Edit2, CheckCircle2 } from 'lucide-react'
import { Card } from './Card'

interface ProductCardProps {
  product: {
    id: number
    name: string
    description: string
    sku: string
    costPrice: number
    sellPrice: number
    stock: number
    inStock: boolean
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="space-y-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <button className="p-2 hover:bg-background rounded-lg transition-colors">
          <Edit2 size={18} className="text-muted-foreground" strokeWidth={2} />
        </button>
        <div className="flex-1 text-right">
          <h3 className="font-semibold text-foreground">{product.name}</h3>
          <p className="text-xs text-muted-foreground">{product.description}</p>
        </div>
      </div>

      {/* SKU */}
      <p className="text-xs text-muted-foreground">
        پارکد کالا: فاقد
        <span className="font-medium text-foreground mr-2">{product.sku}</span>
      </p>

      {/* Pricing and Stock */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <div>
            <span className="text-muted-foreground">خرید: </span>
            <span className="font-semibold text-foreground">{product.costPrice.toLocaleString('fa-IR')}</span>
            <span className="text-xs text-muted-foreground mr-1">تومان</span>
          </div>
          <div>
            <span className="text-muted-foreground">فروش: </span>
            <span className="font-semibold text-primary">{product.sellPrice.toLocaleString('fa-IR')}</span>
            <span className="text-xs text-primary mr-1">تومان</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-2">
            {product.inStock ? (
              <>
                <CheckCircle2 size={16} className="text-green-500" strokeWidth={2} />
                <span className="text-sm font-medium text-green-700 bg-green-50 px-2 py-1 rounded">
                  موجود
                </span>
              </>
            ) : (
              <span className="text-sm font-medium text-red-700 bg-red-50 px-2 py-1 rounded">
                نامیدی
              </span>
            )}
          </div>
          <div className="text-right">
            <span className="text-sm text-muted-foreground">موجودی: </span>
            <span className="font-semibold text-foreground">{product.stock}</span>
            <span className="text-xs text-muted-foreground mr-1">عدد</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
