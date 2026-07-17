import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import AppLayout from "@/app/app-layout"
import CustomersClient from "@/components/CustomersClient"
import { getCustomers } from "@/app/actions/customers"

export default async function CustomersPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect("/sign-in")

  const customers = await getCustomers()

  return (
    <AppLayout>
      <CustomersClient initialCustomers={customers} />
    </AppLayout>
  )
}
