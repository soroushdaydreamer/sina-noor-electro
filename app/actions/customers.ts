"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { customers } from "@/lib/db/schema"
import { and, desc, eq, ilike } from "drizzle-orm"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.id
}

export async function getCustomers(search?: string) {
  const userId = await getUserId()
  const query = db
    .select()
    .from(customers)
    .where(
      search
        ? and(eq(customers.userId, userId), ilike(customers.name, `%${search}%`))
        : eq(customers.userId, userId)
    )
    .orderBy(desc(customers.createdAt))
  return query
}

export async function createCustomer(data: {
  name: string
  phone?: string
  address?: string
  notes?: string
}) {
  const userId = await getUserId()
  await db.insert(customers).values({ ...data, userId })
  revalidatePath("/customers")
}

export async function updateCustomer(
  id: number,
  data: { name?: string; phone?: string; address?: string; notes?: string }
) {
  const userId = await getUserId()
  await db
    .update(customers)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(customers.id, id), eq(customers.userId, userId)))
  revalidatePath("/customers")
}

export async function deleteCustomer(id: number) {
  const userId = await getUserId()
  await db.delete(customers).where(and(eq(customers.id, id), eq(customers.userId, userId)))
  revalidatePath("/customers")
}
