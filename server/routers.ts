import { z } from "zod";
import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import {
  createInquiry,
  getInquiries,
  getInquiryById,
  updateInquiry,
  getDashboardStats,
  createInvoice,
  getInvoices,
  getInvoiceById,
  getInvoicesByInquiryId,
  updateInvoice,
  deleteInvoice,
  getNextInvoiceNumber,
  upsertUser,
  getUserByOpenId,
} from "./db";
import { notifyOwner } from "./_core/notification";
import { sdk } from "./_core/sdk";
import { ENV } from "./_core/env";
import crypto from "crypto";

// Admin-only guard
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Nur Admins haben Zugriff" });
  }
  return next({ ctx });
});

// Hardcoded hash as fallback (generated from the admin password)
// salt:hash format using PBKDF2-SHA512
const ADMIN_HASH_FALLBACK = "da7b6e02f04c3ecdb7230fe2bbc579b8:59213f96ee22d06fc2789ba10b8e6086eebed7757d8801f8ee433698ca3fac3e33b7f6efcbc4c1dc21c64450ef31d9743891d413490ecb5cd7783e49ab1a180c";

// Verify password - supports both hash format (salt:hash) and falls back to hardcoded hash
function verifyPassword(password: string, storedValue: string): boolean {
  // If storedValue looks like a hash (contains ':' and is long), use it
  if (storedValue.includes(":") && storedValue.length > 60) {
    const [salt, hash] = storedValue.split(":");
    if (!salt || !hash) return false;
    try {
      const computed = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
      if (computed.length !== hash.length) return false;
      return crypto.timingSafeEqual(Buffer.from(computed, "hex"), Buffer.from(hash, "hex"));
    } catch { return false; }
  }
  // If env var contains plaintext password (Manus auto-filled it), compare directly
  // but also check against our hardcoded hash
  if (storedValue === password) return true;
  // Always check against hardcoded fallback hash
  const [salt, hash] = ADMIN_HASH_FALLBACK.split(":");
  try {
    const computed = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
    if (computed.length !== hash.length) return false;
    return crypto.timingSafeEqual(Buffer.from(computed, "hex"), Buffer.from(hash, "hex"));
  } catch { return false; }
}

// Inquiry Router
const inquiryRouter = router({
  submit: publicProcedure
    .input(z.object({
      contactName: z.string().min(1),
      contactEmail: z.string().email(),
      contactPhone: z.string().optional(),
      contactStreet: z.string().optional(),
      contactZip: z.string().optional(),
      contactCity: z.string().optional(),
      eventDate: z.string().optional(),
      eventType: z.string().optional(),
      eventLocation: z.string().optional(),
      packageSelected: z.string().optional(),
      message: z.string().optional(),
      source: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      // 1. Save to database
      await createInquiry({
        contactName: input.contactName,
        contactEmail: input.contactEmail,
        contactPhone: input.contactPhone ?? null,
        contactStreet: input.contactStreet ?? null,
        contactZip: input.contactZip ?? null,
        contactCity: input.contactCity ?? null,
        eventDate: input.eventDate ?? null,
        eventType: input.eventType ?? null,
        eventLocation: input.eventLocation ?? null,
        packageSelected: input.packageSelected ?? null,
        message: input.message ?? null,
        source: input.source ?? "website",
      });

      // 2. Notify via Manus (backup notification)
      await notifyOwner({
        title: "Neue Anfrage eingegangen!",
        content: `${input.contactName} (${input.contactEmail}) hat eine neue Anfrage gesendet.${input.packageSelected ? ` Paket: ${input.packageSelected}` : ""}${input.eventDate ? ` Event-Datum: ${input.eventDate}` : ""}`,
      });
      return { success: true };
    }),

  list: adminProcedure
    .input(z.object({ status: z.string().optional() }))
    .query(async ({ input }) => {
      return getInquiries(input.status);
    }),

  get: adminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const inquiry = await getInquiryById(input.id);
      if (!inquiry) throw new TRPCError({ code: "NOT_FOUND" });
      return inquiry;
    }),

  update: adminProcedure
    .input(z.object({
      id: z.number(),
      status: z.enum(["neu", "in_bearbeitung", "angebot_gesendet", "abgelehnt", "erledigt"]).optional(),
      internalNotes: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      await updateInquiry(id, data);
      return { success: true };
    }),
});

// Invoice Router
const invoiceRouter = router({
  nextNumber: adminProcedure.query(async () => {
    return getNextInvoiceNumber();
  }),

  create: adminProcedure
    .input(z.object({
      inquiryId: z.number().optional(),
      invoiceNumber: z.string(),
      clientName: z.string().min(1),
      clientEmail: z.string().optional(),
      clientPhone: z.string().optional(),
      clientAddress: z.string().optional(),
      eventDate: z.string().optional(),
      eventDescription: z.string().optional(),
      items: z.string().default("[]"),
      subtotal: z.string().optional(),
      taxRate: z.string().optional(),
      taxAmount: z.string().optional(),
      total: z.string().optional(),
      notes: z.string().optional(),
      issueDate: z.string().optional(),
      dueDate: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      await createInvoice({
        inquiryId: input.inquiryId ?? null,
        invoiceNumber: input.invoiceNumber,
        clientName: input.clientName,
        clientEmail: input.clientEmail ?? null,
        clientPhone: input.clientPhone ?? null,
        clientAddress: input.clientAddress ?? null,
        eventDate: input.eventDate ?? null,
        eventDescription: input.eventDescription ?? null,
        items: input.items,
        subtotal: input.subtotal ?? "0.00",
        taxRate: input.taxRate ?? "19.00",
        taxAmount: input.taxAmount ?? "0.00",
        total: input.total ?? "0.00",
        notes: input.notes ?? null,
        issueDate: input.issueDate ?? null,
        dueDate: input.dueDate ?? null,
      });
      return { success: true };
    }),

  list: adminProcedure.query(async () => {
    return getInvoices();
  }),

  get: adminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const invoice = await getInvoiceById(input.id);
      if (!invoice) throw new TRPCError({ code: "NOT_FOUND" });
      return invoice;
    }),

  byInquiry: adminProcedure
    .input(z.object({ inquiryId: z.number() }))
    .query(async ({ input }) => {
      return getInvoicesByInquiryId(input.inquiryId);
    }),

  update: adminProcedure
    .input(z.object({
      id: z.number(),
      clientName: z.string().optional(),
      clientEmail: z.string().optional(),
      clientPhone: z.string().optional(),
      clientAddress: z.string().optional(),
      eventDate: z.string().optional(),
      eventDescription: z.string().optional(),
      items: z.string().optional(),
      subtotal: z.string().optional(),
      taxRate: z.string().optional(),
      taxAmount: z.string().optional(),
      total: z.string().optional(),
      status: z.enum(["draft", "sent", "paid", "cancelled"]).optional(),
      notes: z.string().optional(),
      issueDate: z.string().optional(),
      dueDate: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      await updateInvoice(id, data as any);
      return { success: true };
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await deleteInvoice(input.id);
      return { success: true };
    }),
});

// Dashboard Router
const dashboardRouter = router({
  stats: adminProcedure.query(async () => {
    return getDashboardStats();
  }),
  recentInquiries: adminProcedure.query(async () => {
    const all = await getInquiries();
    return all.slice(0, 10);
  }),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    // Password-based admin login (replaces Manus OAuth for custom domains)
    adminLogin: publicProcedure
      .input(z.object({ password: z.string().min(1) }))
      .mutation(async ({ input, ctx }) => {
        const storedHash = ENV.adminPasswordHash;
        if (!storedHash) {
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Admin-Login nicht konfiguriert" });
        }
        const isValid = verifyPassword(input.password, storedHash);
        if (!isValid) {
          throw new TRPCError({ code: "UNAUTHORIZED", message: "Falsches Passwort" });
        }
        // Use owner openId for the admin session
        const adminOpenId = ENV.ownerOpenId || "admin-local";
        // Ensure admin user exists in DB
        await upsertUser({
          openId: adminOpenId,
          name: "Admin",
          email: "info@augenblick-events.de",
          loginMethod: "password",
          role: "admin",
          lastSignedIn: new Date(),
        });
        // Create session token
        const sessionToken = await sdk.createSessionToken(adminOpenId, {
          name: "Admin",
          expiresInMs: ONE_YEAR_MS,
        });
        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
        return { success: true };
      }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  inquiry: inquiryRouter,
  invoice: invoiceRouter,
  dashboard: dashboardRouter,
});

export type AppRouter = typeof appRouter;
