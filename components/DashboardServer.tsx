import { getDashboardStats } from "@/app/actions/products"
import { getTodayStats } from "@/app/actions/invoices"
import Dashboard from "./Dashboard"

interface Props {
  user: { id: string; name: string; email: string }
}

export default async function DashboardServer({ user }: Props) {
  const [productStats, todayStats] = await Promise.all([
    getDashboardStats(),
    getTodayStats(),
  ])

  return (
    <Dashboard
      user={user}
      productCount={productStats.productCount}
      warehouseValue={productStats.warehouseValue}
      lowStockCount={productStats.lowStockCount}
      todaySales={todayStats.todaySales}
      todayInvoiceCount={todayStats.todayInvoiceCount}
    />
  )
}
