import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the db module to avoid real DB calls in tests
vi.mock("./db", () => ({
  createInquiry: vi.fn().mockResolvedValue(undefined),
  getInquiries: vi.fn().mockResolvedValue([]),
  getInquiryById: vi.fn().mockResolvedValue(null),
  updateInquiry: vi.fn().mockResolvedValue(undefined),
  getDashboardStats: vi.fn().mockResolvedValue({
    totalInquiries: 5,
    newInquiries: 2,
    pendingInquiries: 1,
    completedInquiries: 2,
    totalRevenue: "1500.00",
  }),
  createInvoice: vi.fn().mockResolvedValue(undefined),
  getInvoices: vi.fn().mockResolvedValue([]),
  getInvoiceById: vi.fn().mockResolvedValue(null),
  getInvoicesByInquiryId: vi.fn().mockResolvedValue([]),
  updateInvoice: vi.fn().mockResolvedValue(undefined),
  deleteInvoice: vi.fn().mockResolvedValue(undefined),
  getNextInvoiceNumber: vi.fn().mockResolvedValue("AE-2026-001"),
  upsertUser: vi.fn().mockResolvedValue(undefined),
  getUserByOpenId: vi.fn().mockResolvedValue(undefined),
  getDb: vi.fn().mockResolvedValue(null),
}));

vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

function createAdminContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "admin-user",
      email: "admin@augenblick-events.de",
      name: "Admin",
      loginMethod: "manus",
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

describe("inquiry.submit (public)", () => {
  it("accepts a valid inquiry submission", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.inquiry.submit({
      contactName: "Max Mustermann",
      contactEmail: "max@beispiel.de",
      contactPhone: "0176 12345678",
      eventDate: "2026-06-15",
      packageSelected: "Classic",
      message: "Ich möchte den Fotospiegel für meine Hochzeit mieten.",
    });
    expect(result).toEqual({ success: true });
  });

  it("rejects submission without required fields", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(
      caller.inquiry.submit({ contactName: "", contactEmail: "invalid-email" })
    ).rejects.toThrow();
  });
});

describe("inquiry.list (admin only)", () => {
  it("returns inquiry list for admin", async () => {
    const caller = appRouter.createCaller(createAdminContext());
    const result = await caller.inquiry.list({});
    expect(Array.isArray(result)).toBe(true);
  });

  it("throws FORBIDDEN for non-admin users", async () => {
    const ctx = createPublicContext();
    ctx.user = {
      id: 2,
      openId: "regular-user",
      email: "user@example.com",
      name: "Regular User",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    };
    const caller = appRouter.createCaller(ctx);
    await expect(caller.inquiry.list({})).rejects.toThrow("Nur Admins haben Zugriff");
  });
});

describe("invoice.nextNumber (admin only)", () => {
  it("returns the next invoice number", async () => {
    const caller = appRouter.createCaller(createAdminContext());
    const result = await caller.invoice.nextNumber();
    expect(result).toBe("AE-2026-001");
  });
});

describe("dashboard.stats (admin only)", () => {
  it("returns dashboard statistics", async () => {
    const caller = appRouter.createCaller(createAdminContext());
    const result = await caller.dashboard.stats();
    expect(result).toHaveProperty("totalInquiries");
    expect(result).toHaveProperty("newInquiries");
    expect(result).toHaveProperty("totalRevenue");
  });
});
