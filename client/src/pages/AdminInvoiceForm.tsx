import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocation, useParams, useSearch } from "wouter";
import AdminLayout from "@/components/AdminLayout";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Printer,
  RefreshCw,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";

interface LineItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export default function AdminInvoiceForm() {
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();
  const params = useParams<{ id: string }>();
  const search = useSearch();
  const searchParams = new URLSearchParams(search);
  const isEdit = params.id && params.id !== "neu";
  const invoiceId = isEdit ? parseInt(params.id!) : null;

  // Pre-fill from inquiry params
  const prefillName = searchParams.get("name") ?? "";
  const prefillEmail = searchParams.get("email") ?? "";
  const prefillPhone = searchParams.get("phone") ?? "";
  const prefillEventDate = searchParams.get("eventDate") ?? "";
  const prefillPackage = searchParams.get("package") ?? "";
  const prefillInquiryId = searchParams.get("inquiryId") ? parseInt(searchParams.get("inquiryId")!) : undefined;

  const { data: nextNumber } = trpc.invoice.nextNumber.useQuery(undefined, { enabled: !isEdit });
  const { data: existingInvoice } = trpc.invoice.get.useQuery({ id: invoiceId! }, { enabled: !!invoiceId });

  const [form, setForm] = useState({
    invoiceNumber: "",
    clientName: prefillName,
    clientEmail: prefillEmail,
    clientPhone: prefillPhone,
    clientAddress: "",
    eventDate: prefillEventDate,
    eventDescription: prefillPackage ? `Fotospiegel-Verleih: ${prefillPackage}` : "",
    taxRate: "19",
    notes: "Vielen Dank für Ihr Vertrauen in Augenblick Events!\nBitte überweisen Sie den Betrag innerhalb von 14 Tagen.",
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0],
    status: "draft" as "draft" | "sent" | "paid" | "cancelled",
  });

  const [items, setItems] = useState<LineItem[]>([
    { description: prefillPackage || "", quantity: 1, unitPrice: 0 },
  ]);

  // Load next invoice number
  useEffect(() => {
    if (nextNumber && !isEdit) {
      setForm((f) => ({ ...f, invoiceNumber: nextNumber }));
    }
  }, [nextNumber, isEdit]);

  // Load existing invoice
  useEffect(() => {
    if (existingInvoice) {
      setForm({
        invoiceNumber: existingInvoice.invoiceNumber,
        clientName: existingInvoice.clientName,
        clientEmail: existingInvoice.clientEmail ?? "",
        clientPhone: existingInvoice.clientPhone ?? "",
        clientAddress: existingInvoice.clientAddress ?? "",
        eventDate: existingInvoice.eventDate ?? "",
        eventDescription: existingInvoice.eventDescription ?? "",
        taxRate: String(existingInvoice.taxRate ?? 19),
        notes: existingInvoice.notes ?? "",
        issueDate: existingInvoice.issueDate ?? new Date().toISOString().split("T")[0],
        dueDate: existingInvoice.dueDate ?? "",
        status: (existingInvoice.status as any) ?? "draft",
      });
      if (existingInvoice.items) {
        try {
          const parsed = typeof existingInvoice.items === "string"
            ? JSON.parse(existingInvoice.items)
            : existingInvoice.items;
          if (Array.isArray(parsed) && parsed.length > 0) setItems(parsed);
        } catch {}
      }
    }
  }, [existingInvoice]);

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const taxAmount = subtotal * (parseFloat(form.taxRate) / 100);
  const total = subtotal + taxAmount;

  const createMutation = trpc.invoice.create.useMutation({
    onSuccess: () => {
      toast.success("Rechnung erstellt!");
      navigate("/admin/rechnungen");
    },
    onError: () => toast.error("Fehler beim Erstellen"),
  });

  const updateMutation = trpc.invoice.update.useMutation({
    onSuccess: () => {
      toast.success("Rechnung aktualisiert!");
      navigate("/admin/rechnungen");
    },
    onError: () => toast.error("Fehler beim Speichern"),
  });

  const handleSave = () => {
    const data = {
      invoiceNumber: form.invoiceNumber,
      clientName: form.clientName,
      clientEmail: form.clientEmail || undefined,
      clientPhone: form.clientPhone || undefined,
      clientAddress: form.clientAddress || undefined,
      eventDate: form.eventDate || undefined,
      eventDescription: form.eventDescription || undefined,
      items: JSON.stringify(items),
      subtotal: subtotal.toString(),
      taxRate: form.taxRate,
      taxAmount: taxAmount.toString(),
      total: total.toString(),
      notes: form.notes || undefined,
      issueDate: form.issueDate,
      dueDate: form.dueDate || undefined,
      inquiryId: prefillInquiryId,
    };

    if (isEdit && invoiceId) {
      updateMutation.mutate({ id: invoiceId, ...data, status: form.status });
    } else {
      createMutation.mutate(data);
    }
  };

  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Rechnung ${form.invoiceNumber}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Arial', sans-serif; font-size: 12px; color: #1a1a1a; padding: 40px; }
          .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; }
          .company-details { font-size: 11px; color: #666; margin-top: 8px; line-height: 1.6; }
          .invoice-title { text-align: right; }
          .invoice-title h1 { font-size: 28px; font-weight: bold; color: #C8A96E; }
          .invoice-title p { color: #666; font-size: 12px; margin-top: 4px; }
          .divider { border: none; border-top: 2px solid #C8A96E; margin: 24px 0; }
          .billing { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 32px; }
          .billing-section h3 { font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: #999; margin-bottom: 8px; }
          .billing-section p { line-height: 1.6; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
          th { background: #f5f5f5; padding: 10px 12px; text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: #666; }
          td { padding: 10px 12px; border-bottom: 1px solid #eee; }
          .text-right { text-align: right; }
          .totals { margin-left: auto; width: 280px; }
          .totals-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 13px; }
          .totals-row.total { font-weight: bold; font-size: 16px; border-top: 2px solid #C8A96E; padding-top: 10px; margin-top: 4px; color: #C8A96E; }
          .notes { margin-top: 32px; padding: 16px; background: #f9f9f9; border-radius: 8px; font-size: 11px; color: #666; line-height: 1.6; }
          .footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #eee; font-size: 10px; color: #999; text-align: center; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663234853310/VNEAZQM38qzAD6TzimHaYW/logo-cropped_0bfee93e.png" alt="Augenblick Events" style="height: 50px; width: auto; margin-bottom: 10px; display: block;" />
            <div class="company-details">
              Augenblick Events<br>
              Rheinhessen<br>
              Tel: 0176 64099301<br>
              info@augenblick-events.de<br>
              www.augenblick-events.de
            </div>
          </div>
          <div class="invoice-title">
            <h1>RECHNUNG</h1>
            <p>Nr. ${form.invoiceNumber}</p>
            <p>Datum: ${form.issueDate}</p>
            <p>Fällig: ${form.dueDate}</p>
          </div>
        </div>
        <hr class="divider">
        <div class="billing">
          <div class="billing-section">
            <h3>Rechnungsempfänger</h3>
            <p><strong>${form.clientName}</strong><br>
            ${form.clientAddress ? form.clientAddress.replace(/\n/g, "<br>") : ""}<br>
            ${form.clientEmail ? `E-Mail: ${form.clientEmail}<br>` : ""}
            ${form.clientPhone ? `Tel: ${form.clientPhone}` : ""}</p>
          </div>
          <div class="billing-section">
            <h3>Event-Details</h3>
            <p>${form.eventDate ? `Datum: <strong>${form.eventDate}</strong><br>` : ""}
            ${form.eventDescription ? `Leistung: ${form.eventDescription}` : ""}</p>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Pos.</th>
              <th>Beschreibung</th>
              <th class="text-right">Menge</th>
              <th class="text-right">Einzelpreis</th>
              <th class="text-right">Gesamt</th>
            </tr>
          </thead>
          <tbody>
            ${items.map((item, i) => `
              <tr>
                <td>${i + 1}</td>
                <td>${item.description}</td>
                <td class="text-right">${item.quantity}</td>
                <td class="text-right">${item.unitPrice.toFixed(2)} \u20ac</td>
                <td class="text-right">${(item.quantity * item.unitPrice).toFixed(2)} \u20ac</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <div class="totals">
          <div class="totals-row"><span>Nettobetrag</span><span>${subtotal.toFixed(2)} \u20ac</span></div>
          <div class="totals-row"><span>MwSt. ${form.taxRate}%</span><span>${taxAmount.toFixed(2)} \u20ac</span></div>
          <div class="totals-row total"><span>Gesamtbetrag</span><span>${total.toFixed(2)} \u20ac</span></div>
        </div>
        ${form.notes ? `<div class="notes">${form.notes.replace(/\n/g, "<br>")}</div>` : ""}
        <div class="footer">
          Augenblick Events | Rheinhessen | info@augenblick-events.de | www.augenblick-events.de
        </div>
      </body>
      </html>
    `);
    win.document.close();
    win.print();
  };

  const addItem = () => setItems([...items, { description: "", quantity: 1, unitPrice: 0 }]);
  const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i));
  const updateItem = (i: number, field: keyof LineItem, value: string | number) => {
    setItems(items.map((item, idx) => idx === i ? { ...item, [field]: value } : item));
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <AdminLayout activePath="/admin/rechnungen">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-4 md:px-8 py-4 md:py-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 md:gap-4">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white" onClick={() => navigate("/admin/rechnungen")}>
              <ArrowLeft className="w-4 h-4 mr-1" />Zurück
            </Button>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-white">{isEdit ? "Rechnung bearbeiten" : "Neue Rechnung"}</h1>
              <p className="text-gray-400 text-xs md:text-sm mt-0.5">{form.invoiceNumber}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white text-xs md:text-sm" onClick={handlePrint}>
              <Printer className="w-4 h-4 mr-1 md:mr-2" />PDF
            </Button>
            <Button size="sm" className="bg-[#C8A96E] hover:bg-[#B8995E] text-white text-xs md:text-sm" onClick={handleSave} disabled={isPending}>
              {isPending ? <RefreshCw className="w-4 h-4 animate-spin mr-1" /> : <Save className="w-4 h-4 mr-1" />}
              Speichern
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Invoice Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Client Info */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 md:p-6">
              <h2 className="text-white font-semibold mb-4">Kundeninformationen</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Name *</label>
                  <Input value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} className="bg-gray-800 border-gray-700 text-white" required />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">E-Mail</label>
                  <Input type="email" value={form.clientEmail} onChange={(e) => setForm({ ...form, clientEmail: e.target.value })} className="bg-gray-800 border-gray-700 text-white" />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Telefon</label>
                  <Input value={form.clientPhone} onChange={(e) => setForm({ ...form, clientPhone: e.target.value })} className="bg-gray-800 border-gray-700 text-white" />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Event-Datum</label>
                  <Input type="date" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} className="bg-gray-800 border-gray-700 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Adresse</label>
                <Textarea value={form.clientAddress} onChange={(e) => setForm({ ...form, clientAddress: e.target.value })} className="bg-gray-800 border-gray-700 text-white min-h-[60px]" placeholder="Straße, PLZ, Ort" />
              </div>
              <div className="mt-4">
                <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Leistungsbeschreibung</label>
                <Input value={form.eventDescription} onChange={(e) => setForm({ ...form, eventDescription: e.target.value })} className="bg-gray-800 border-gray-700 text-white" placeholder="z.B. Fotospiegel-Verleih: Classic Paket" />
              </div>
            </div>

            {/* Line Items */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 md:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-semibold">Positionen</h2>
                <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:bg-gray-800 text-xs" onClick={addItem}>
                  <Plus className="w-3 h-3 mr-1" />Position
                </Button>
              </div>
              <div className="space-y-3">
                {items.map((item, i) => (
                  <div key={i} className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-12 md:col-span-5">
                      {i === 0 && <label className="text-gray-500 text-xs mb-1 block">Beschreibung</label>}
                      <Input value={item.description} onChange={(e) => updateItem(i, "description", e.target.value)} className="bg-gray-800 border-gray-700 text-white text-sm" placeholder="Leistung" />
                    </div>
                    <div className="col-span-4 md:col-span-2">
                      {i === 0 && <label className="text-gray-500 text-xs mb-1 block">Menge</label>}
                      <Input type="number" min={1} value={item.quantity} onChange={(e) => updateItem(i, "quantity", parseInt(e.target.value) || 0)} className="bg-gray-800 border-gray-700 text-white text-sm" />
                    </div>
                    <div className="col-span-4 md:col-span-3">
                      {i === 0 && <label className="text-gray-500 text-xs mb-1 block">Einzelpreis (\u20ac)</label>}
                      <Input type="number" min={0} step={0.01} value={item.unitPrice} onChange={(e) => updateItem(i, "unitPrice", parseFloat(e.target.value) || 0)} className="bg-gray-800 border-gray-700 text-white text-sm" />
                    </div>
                    <div className="col-span-3 md:col-span-1 flex items-center justify-center gap-2">
                      <span className="text-gray-400 text-sm hidden md:inline">{(item.quantity * item.unitPrice).toFixed(2)}\u20ac</span>
                      {items.length > 1 && (
                        <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-300 p-1">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <div className="col-span-1 md:hidden flex items-center">
                      <span className="text-gray-400 text-xs">{(item.quantity * item.unitPrice).toFixed(2)}\u20ac</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 md:p-6">
              <h2 className="text-white font-semibold mb-4">Notizen / Zahlungshinweis</h2>
              <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="bg-gray-800 border-gray-700 text-white min-h-[80px]" />
            </div>
          </div>

          {/* Right: Invoice Details & Summary */}
          <div className="space-y-6">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 md:p-6">
              <h2 className="text-white font-semibold mb-4">Rechnungsdetails</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Rechnungsnummer</label>
                  <Input value={form.invoiceNumber} onChange={(e) => setForm({ ...form, invoiceNumber: e.target.value })} className="bg-gray-800 border-gray-700 text-white font-mono" />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Rechnungsdatum</label>
                  <Input type="date" value={form.issueDate} onChange={(e) => setForm({ ...form, issueDate: e.target.value })} className="bg-gray-800 border-gray-700 text-white" />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Fälligkeitsdatum</label>
                  <Input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className="bg-gray-800 border-gray-700 text-white" />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">MwSt.-Satz (%)</label>
                  <Input type="number" min={0} max={100} value={form.taxRate} onChange={(e) => setForm({ ...form, taxRate: e.target.value })} className="bg-gray-800 border-gray-700 text-white" />
                </div>
                {isEdit && (
                  <div>
                    <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Status</label>
                    <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as any })}>
                      <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="draft" className="text-white hover:bg-gray-700">Entwurf</SelectItem>
                        <SelectItem value="sent" className="text-white hover:bg-gray-700">Gesendet</SelectItem>
                        <SelectItem value="paid" className="text-white hover:bg-gray-700">Bezahlt</SelectItem>
                        <SelectItem value="cancelled" className="text-white hover:bg-gray-700">Storniert</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </div>

            {/* Preview Summary */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 md:p-6">
              <h2 className="text-white font-semibold mb-4">Zusammenfassung</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Positionen</span>
                  <span>{items.length}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Netto</span>
                  <span>{subtotal.toFixed(2)} \u20ac</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>MwSt. ({form.taxRate}%)</span>
                  <span>{taxAmount.toFixed(2)} \u20ac</span>
                </div>
                <div className="flex justify-between font-bold text-white text-base pt-2 border-t border-gray-700">
                  <span>Gesamt</span>
                  <span className="text-[#C8A96E]">{total.toFixed(2)} \u20ac</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
