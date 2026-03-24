import { eq, desc, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, inquiries, invoices, InsertInquiry, InsertInvoice } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ─── Inquiries (Anfragen) ────────────────────────────────────────────────────────────────────────────

export async function createInquiry(data: InsertInquiry) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(inquiries).values(data);
  return result;
}

export async function getInquiries(status?: string) {
  const db = await getDb();
  if (!db) return [];
  if (status && status !== "alle") {
    return db.select().from(inquiries)
      .where(eq(inquiries.status, status as any))
      .orderBy(desc(inquiries.createdAt));
  }
  return db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
}

export async function getInquiryById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(inquiries).where(eq(inquiries.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateInquiry(id: number, data: Partial<InsertInquiry>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(inquiries).set(data).where(eq(inquiries.id, id));
}

export async function getDashboardStats() {
  const db = await getDb();
  if (!db) return { total: 0, neu: 0, in_bearbeitung: 0, erledigt: 0, angebot_gesendet: 0 };
  const [totalResult] = await db.select({ count: sql<number>`count(*)` }).from(inquiries);
  const [neuResult] = await db.select({ count: sql<number>`count(*)` }).from(inquiries).where(eq(inquiries.status, "neu"));
  const [inBearbeitungResult] = await db.select({ count: sql<number>`count(*)` }).from(inquiries).where(eq(inquiries.status, "in_bearbeitung"));
  const [erledigtResult] = await db.select({ count: sql<number>`count(*)` }).from(inquiries).where(eq(inquiries.status, "erledigt"));
  const [angebotResult] = await db.select({ count: sql<number>`count(*)` }).from(inquiries).where(eq(inquiries.status, "angebot_gesendet"));
  return {
    total: Number(totalResult?.count ?? 0),
    neu: Number(neuResult?.count ?? 0),
    in_bearbeitung: Number(inBearbeitungResult?.count ?? 0),
    erledigt: Number(erledigtResult?.count ?? 0),
    angebot_gesendet: Number(angebotResult?.count ?? 0),
  };
}

// ─── Invoices (Rechnungen) ───────────────────────────────────────────────────────────────────────────

export async function getNextInvoiceNumber() {
  const db = await getDb();
  if (!db) return "AE-2026-001";
  const year = new Date().getFullYear();
  const [result] = await db.select({ count: sql<number>`count(*)` }).from(invoices);
  const count = Number(result?.count ?? 0) + 1;
  return `AE-${year}-${String(count).padStart(3, "0")}`;
}

export async function createInvoice(data: InsertInvoice) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(invoices).values(data);
  return result;
}

export async function getInvoices() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(invoices).orderBy(desc(invoices.createdAt));
}

export async function getInvoiceById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(invoices).where(eq(invoices.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getInvoicesByInquiryId(inquiryId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(invoices).where(eq(invoices.inquiryId, inquiryId)).orderBy(desc(invoices.createdAt));
}

export async function updateInvoice(id: number, data: Partial<InsertInvoice>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(invoices).set(data).where(eq(invoices.id, id));
}

export async function deleteInvoice(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(invoices).where(eq(invoices.id, id));
}
