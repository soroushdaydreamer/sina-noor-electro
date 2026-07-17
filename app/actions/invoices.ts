"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { invoices, invoiceItems, products } from "@/lib/db/schema"
import { and, desc, eq, sql } from "drizzle-orm"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.id
}

function generateInvoiceNumber() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, "0")
  const d = String(now.getDate()).padStart(2, "0")
  const rand = String(Math.floor(Math.random() * 9000) + 1000)
  return `INV-${y}${m}${d}-${rand}`
}

export async function getInvoices() {
  const userId = await getUserId()
  return db
    .select()
    .from(invoices)
    .where(eq(invoices.userId, userId))
    .orderBy(desc(invoices.createdAt))
}

export async function getInvoiceWithItems(id: number) {
  const userId = await getUserId()
  const [invoice] = await db
    .select()
    .from(invoices)
    .where(and(eq(invoices.id, id), eq(invoices.userId, userId)))

  if (!invoice) return null

  const items = await db
    .select()
    .from(invoiceItems)
    .where(and(eq(invoiceItems.invoiceId, id), eq(invoiceItems.userId, userId)))

  return { invoice, items }
}

export async function getTodayStats() {
  const userId = await getUserId()
  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)

  const [todaySales] = await db
    .select({
      total: sql<string>`coalesce(sum("finalAmount"::numeric), 0)`,
      count: sql<number>`count(*)::int`,
    })
    .from(invoices)
    .where(
      and(
        eq(invoices.userId, userId),
        sql`"createdAt" >= ${todayStart}`
      )
    )

  return {
    todaySales: Number(todaySales?.total ?? 0),
    todayInvoiceCount: todaySales?.count ?? 0,
  }
}

export async function createInvoice(data: {
  type: string
  customerId?: number
  customerName?: string
  discountAmount?: number
  notes?: string
  items: {
    productId?: number
    productName: string
    productSku?: string
    quantity: number
    unitPrice: number
    discount?: number
  }[]
}) {
  const userId = await getUserId()
  const invoiceNumber = generateInvoiceNumber()

  const totalAmount = data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
  const discountAmount = data.discountAmount ?? 0
  const finalAmount = totalAmount - discountAmount

  const [newInvoice] = await db
    .insert(invoices)
    .values({
      userId,
      invoiceNumber,
      type: data.type,
      customerId: data.customerId,
      customerName: data.customerName,
      totalAmount: String(totalAmount),
      discountAmount: String(discountAmount),
      finalAmount: String(finalAmount),
      notes: data.notes,
    })
    .returning()

  for (const item of data.items) {
    const lineTotal = item.quantity * item.unitPrice
    await db.insert(invoiceItems).values({
      userId,
      invoiceId: newInvoice.id,
      productId: item.productId,
      productName: item.productName,
      productSku: item.productSku,
      quantity: item.quantity,
      unitPrice: String(item.unitPrice),
      discount: String(item.discount ?? 0),
      lineTotal: String(lineTotal),
    })

    // Deduct stock if product linked
    if (item.productId && data.type === "sale") {
      await db
        .update(products)
        .set({ stock: sql`stock - ${item.quantity}` })
        .where(and(eq(products.id, item.productId), eq(products.userId, userId)))
    }
  }

  revalidatePath("/invoices")
  revalidatePath("/warehouse")
  revalidatePath("/")
  return newInvoice
}
