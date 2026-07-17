"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { categories } from "@/lib/db/schema"
import { and, asc, eq } from "drizzle-orm"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.id
}

export async function getCategories() {
  const userId = await getUserId()
  return db
    .select()
    .from(categories)
    .where(eq(categories.userId, userId))
    .orderBy(asc(categories.name))
}

export async function createCategory(data: { name: string; description?: string }) {
  const userId = await getUserId()
  await db.insert(categories).values({ ...data, userId })
  revalidatePath("/warehouse")
  revalidatePath("/management")
}

export async function deleteCategory(id: number) {
  const userId = await getUserId()
  await db.delete(categories).where(and(eq(categories.id, id), eq(categories.userId, userId)))
  revalidatePath("/warehouse")
  revalidatePath("/management")
}
