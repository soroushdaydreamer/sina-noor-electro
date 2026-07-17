"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { products, categories } from "@/lib/db/schema"
import { and, desc, eq, ilike, or, sql } from "drizzle-orm"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.id
}

export async function getProducts(search?: string, categoryId?: number) {
  const userId = await getUserId()
  const conditions = [eq(products.userId, userId)]
  if (search) {
    conditions.push(
      or(
        ilike(products.name, `%${search}%`),
        ilike(products.sku, `%${search}%`),
        ilike(products.brand, `%${search}%`)
      )!
    )
  }
  if (categoryId) {
    conditions.push(eq(products.categoryId, categoryId))
  }
  return db
    .select()
    .from(products)
    .where(and(...conditions))
    .orderBy(desc(products.createdAt))
}

export async function getProductById(id: number) {
  const userId = await getUserId()
  const rows = await db
    .select()
    .from(products)
    .where(and(eq(products.id, id), eq(products.userId, userId)))
  return rows[0] ?? null
}

export async function createProduct(data: {
  name: string
  sku?: string
  barcode?: string
  categoryId?: number
  brand?: string
  unit?: string
  buyPrice: number
  sellPrice: number
  stock: number
  minStock?: number
  description?: string
}) {
  const userId = await getUserId()
  await db.insert(products).values({ ...data, userId })
  revalidatePath("/warehouse")
  revalidatePath("/")
}

export async function updateProduct(
  id: number,
  data: {
    name?: string
    sku?: string
    barcode?: string
    categoryId?: number
    brand?: string
    unit?: string
    buyPrice?: number
    sellPrice?: number
    stock?: number
    minStock?: number
    description?: string
  }
) {
  const userId = await getUserId()
  await db
    .update(products)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(products.id, id), eq(products.userId, userId)))
  revalidatePath("/warehouse")
  revalidatePath("/")
}

export async function deleteProduct(id: number) {
  const userId = await getUserId()
  await db.delete(products).where(and(eq(products.id, id), eq(products.userId, userId)))
  revalidatePath("/warehouse")
  revalidatePath("/")
}

export async function getDashboardStats() {
  const userId = await getUserId()
  const [productCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(products)
    .where(eq(products.userId, userId))

  const [warehouseValue] = await db
    .select({
      value: sql<string>`coalesce(sum(stock::numeric * "buyPrice"::numeric), 0)`,
    })
    .from(products)
    .where(eq(products.userId, userId))

  const [lowStock] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(products)
    .where(
      and(
        eq(products.userId, userId),
        sql`stock <= "minStock"`
      )
    )

  return {
    productCount: productCount?.count ?? 0,
    warehouseValue: Number(warehouseValue?.value ?? 0),
    lowStockCount: lowStock?.count ?? 0,
  }
}
