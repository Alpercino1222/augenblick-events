import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── Anfragen (Kundenanfragen) ───────────────────────────────────────────────

export const inquiryStatusEnum = mysqlEnum("inquiryStatus", [
  "neu",
  "in_bearbeitung",
  "angebot_gesendet",
  "abgelehnt",
  "erledigt",
]);

export const inquiries = mysqlTable("inquiries", {
  id: int("id").autoincrement().primaryKey(),

  // Kontaktdaten
  contactName: varchar("contactName", { length: 200 }).notNull(),
  contactEmail: varchar("contactEmail", { length: 320 }).notNull(),
  contactPhone: varchar("contactPhone", { length: 50 }),
  // Adresse
  contactStreet: varchar("contactStreet", { length: 200 }),
  contactZip: varchar("contactZip", { length: 20 }),
  contactCity: varchar("contactCity", { length: 100 }),

  // Event-Details
  eventDate: varchar("eventDate", { length: 50 }),
  eventType: varchar("eventType", { length: 100 }),
  eventLocation: varchar("eventLocation", { length: 200 }),
  packageSelected: varchar("packageSelected", { length: 50 }),
  message: text("message"),

  // Status & Verwaltung
  status: mysqlEnum("status", ["neu", "in_bearbeitung", "angebot_gesendet", "abgelehnt", "erledigt"]).default("neu").notNull(),
  internalNotes: text("internalNotes"),
  source: varchar("source", { length: 50 }).default("website"),

  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = typeof inquiries.$inferInsert;

// ─── Rechnungen ─────────────────────────────────────────────────────────────

export const invoices = mysqlTable("invoices", {
  id: int("id").autoincrement().primaryKey(),

  // Verknüpfung mit Anfrage (optional)
  inquiryId: int("inquiryId"),

  // Rechnungsnummer (z.B. AE-2026-001)
  invoiceNumber: varchar("invoiceNumber", { length: 50 }).notNull().unique(),

  // Kundendaten
  clientName: varchar("clientName", { length: 200 }).notNull(),
  clientEmail: varchar("clientEmail", { length: 320 }),
  clientPhone: varchar("clientPhone", { length: 50 }),
  clientAddress: text("clientAddress"),

  // Event-Bezug
  eventDate: varchar("eventDate", { length: 50 }),
  eventDescription: varchar("eventDescription", { length: 200 }),

  // Positionen als JSON: [{ description, quantity, unitPrice }]
  items: text("items").notNull().default("[]"),

  // Beträge
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).default("0.00"),
  taxRate: decimal("taxRate", { precision: 5, scale: 2 }).default("19.00"),
  taxAmount: decimal("taxAmount", { precision: 10, scale: 2 }).default("0.00"),
  total: decimal("total", { precision: 10, scale: 2 }).default("0.00"),

  // Status & Notizen
  status: mysqlEnum("invoiceStatus", ["draft", "sent", "paid", "cancelled"]).default("draft").notNull(),
  notes: text("notes"),

  // Datum
  issueDate: varchar("issueDate", { length: 20 }),
  dueDate: varchar("dueDate", { length: 20 }),

  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Invoice = typeof invoices.$inferSelect;
export type InsertInvoice = typeof invoices.$inferInsert;