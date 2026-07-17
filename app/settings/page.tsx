import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import AppLayout from "@/app/app-layout"
import SettingsClient from "@/components/SettingsClient"

export default async function SettingsPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect("/sign-in")
  return (
    <AppLayout>
      <SettingsClient user={session.user} />
    </AppLayout>
  )
}
