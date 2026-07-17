import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import AppLayout from "@/app/app-layout"
import WarehouseClient from "@/components/WarehouseClient"
import { getProducts } from "@/app/actions/products"
import { getCategories } from "@/app/actions/categories"

export default async function WarehousePage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect("/sign-in")

  const [initialProducts, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ])

  return (
    <AppLayout>
      <WarehouseClient initialProducts={initialProducts} categories={categories} />
    </AppLayout>
  )
}
