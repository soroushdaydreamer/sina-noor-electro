import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import AppLayout from "@/app/app-layout"
import ManagementGrid from "@/components/ManagementGrid"

export default async function ManagementPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect("/sign-in")
  return (
    <AppLayout>
      <ManagementGrid />
    </AppLayout>
  )
}
