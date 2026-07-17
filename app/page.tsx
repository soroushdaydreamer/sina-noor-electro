import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import AppLayout from "./app-layout"
import DashboardServer from "@/components/DashboardServer"

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect("/sign-in")
  return (
    <AppLayout>
      <DashboardServer user={session.user} />
    </AppLayout>
  )
}
