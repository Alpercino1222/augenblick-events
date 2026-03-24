import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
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
} from "./db";
import { notifyOwner } from "./_core/notification";
import axios from "axios";

// Admin-only guard
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Nur Admins haben Zugriff" });
  }
  return next({ ctx });
});

// Inquiry Router
const inquiryRouter = router({
  submit: publicProcedure
    .input(z.object({
      contactName: z.string().min(1),
      contactEmail: z.string().email(),
      contactPhone: z.string().optional(),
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
        eventDate: input.eventDate ?? null,
        eventType: input.eventType ?? null,
        eventLocation: input.eventLocation ?? null,
        packageSelected: input.packageSelected ?? null,
        message: input.message ?? null,
        source: input.source ?? "website",
      });

      // 2. Send email via FormSubmit to info@augenblick-events.de
      try {
        await axios.post("https://formsubmit.co/ajax/info@augenblick-events.de", {
          name: input.contactName,
          email: input.contactEmail,
          phone: input.contactPhone || "Nicht angegeben",
          date: input.eventDate || "Nicht angegeben",
          paket: input.packageSelected || "Kein Paket gew\u00e4hlt",
          message: input.message || "Keine Nachricht",
          _subject: `Neue Anfrage: ${input.contactName}${input.packageSelected ? ` - ${input.packageSelected}` : ""}`,
          _template: "table",
        }, {
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          timeout: 10000,
        });
      } catch (emailErr) {
        console.error("[FormSubmit] Email send failed:", emailErr);
        // Don't fail the whole request if email fails
      }

      // 3. Also notify via Manus (backup)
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
