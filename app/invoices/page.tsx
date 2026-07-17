import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import AppLayout from "@/app/app-layout"
import InvoicesClient from "@/components/InvoicesClient"
import { getInvoices } from "@/app/actions/invoices"
import { getProducts } from "@/app/actions/products"
import { getCustomers } from "@/app/actions/customers"

export default async function InvoicesPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect("/sign-in")

  const [invoices, products, customers] = await Promise.all([
    getInvoices(),
    getProducts(),
    getCustomers(),
  ])

  return (
    <AppLayout>
      <InvoicesClient initialInvoices={invoices} products={products} customers={customers} />
    </AppLayout>
  )
}
