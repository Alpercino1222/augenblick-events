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
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface LineItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663234853310/VNEAZQM38qzAD6TzimHaYW/logo-dark_0c31aedf.png";

export default function AdminInvoiceForm() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const params = useParams<{ id: string }>();
  const search = useSearch();
  const searchParams = new URLSearchParams(search);
  const isEdit = params.id && params.id !== "neu";
  const invoiceId = isEdit ? parseInt(params.id!) : null;

  const prefillName = searchParams.get("name") ?? "";
  const prefillEmail = searchParams.get("email") ?? "";
  const prefillPhone = searchParams.get("phone") ?? "";
  const prefillStreet = searchParams.get("street") ?? "";
  const prefillZip = searchParams.get("zip") ?? "";
  const prefillCity = searchParams.get("city") ?? "";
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
    clientAddress: [prefillStreet, prefillZip && prefillCity ? `${prefillZip} ${prefillCity}` : (prefillZip || prefillCity)].filter(Boolean).join(", "),
    eventDate: prefillEventDate,
    eventDescription: prefillPackage ? `Fotospiegel-Verleih: ${prefillPackage}` : "",
    taxRate: "19",
    notes: "Zahlbar innerhalb von 14 Tagen ab Rechnungsdatum netto.",
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0],
    status: "draft" as "draft" | "sent" | "paid" | "cancelled",
    kleinunternehmer: false,
  });

  const [items, setItems] = useState<LineItem[]>([
    { description: prefillPackage || "", quantity: 1, unitPrice: 0 },
  ]);

  useEffect(() => {
    if (nextNumber && !isEdit) {
      setForm((f) => ({ ...f, invoiceNumber: nextNumber }));
    }
  }, [nextNumber, isEdit]);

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
        notes: existingInvoice.notes ?? "Zahlbar innerhalb von 14 Tagen ab Rechnungsdatum netto.",
        issueDate: existingInvoice.issueDate ?? new Date().toISOString().split("T")[0],
        dueDate: existingInvoice.dueDate ?? "",
        status: (existingInvoice.status as any) ?? "draft",
        kleinunternehmer: false,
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

  const subtotal = items.reduce((sum, item) => sum + (item.quantity || 0) * (item.unitPrice || 0), 0);
  const taxRateNum = form.kleinunternehmer ? 0 : (parseFloat(form.taxRate) || 0);
  const taxAmount = subtotal * (taxRateNum / 100);
  const total = subtotal + taxAmount;

  const createMutation = trpc.invoice.create.useMutation({
    onSuccess: () => { toast.success("Rechnung erstellt!"); navigate("/admin/rechnungen"); },
    onError: () => toast.error("Fehler beim Erstellen"),
  });

  const updateMutation = trpc.invoice.update.useMutation({
    onSuccess: () => { toast.success("Rechnung aktualisiert!"); navigate("/admin/rechnungen"); },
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
      taxRate: form.kleinunternehmer ? "0" : form.taxRate,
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

  const handlePrint = () => {
    const win = window.open("", "_blank");
    if (!win) return;

    const formatDate = (d: string) => {
      if (!d) return "";
      const parts = d.split("-");
      if (parts.length === 3) return `${parts[2]}.${parts[1]}.${parts[0]}`;
      return d;
    };

    const itemsHtml = items.map((item, i) => `
      <tr>
        <td>${item.description || ""}</td>
        <td style="text-align:center">${item.quantity}</td>
        <td style="text-align:right">&euro; ${(item.unitPrice || 0).toFixed(2)}</td>
        <td style="text-align:right">&euro; ${((item.quantity || 0) * (item.unitPrice || 0)).toFixed(2)}</td>
      </tr>
    `).join("");

    const totalsHtml = form.kleinunternehmer
      ? `<div class="total-row total-final"><span>GESAMTBETRAG:</span><span>&euro; ${total.toFixed(2)}</span></div>`
      : `
        <div class="total-row"><span>Nettobetrag</span><span>&euro; ${subtotal.toFixed(2)}</span></div>
        <div class="total-row"><span>MwSt. ${form.taxRate}%</span><span>&euro; ${taxAmount.toFixed(2)}</span></div>
        <div class="total-row total-final"><span>GESAMTBETRAG:</span><span>&euro; ${total.toFixed(2)}</span></div>
      `;

    const kleinunternehmerText = form.kleinunternehmer
      ? `<p class="kleinunternehmer"><em>Gem&auml;&szlig; &sect; 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).</em></p>`
      : "";

    win.document.write(`<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Rechnung ${form.invoiceNumber}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #222; background: #fff; padding: 40px 50px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; }
    .logo { height: 45px; width: auto; max-width: 220px; }
    .invoice-meta { text-align: right; }
    .invoice-meta h1 { font-size: 26px; font-weight: bold; color: #111; letter-spacing: 1px; margin-bottom: 8px; }
    .invoice-meta p { font-size: 12px; color: #444; line-height: 1.7; }
    .divider { border: none; border-top: 1px solid #ccc; margin: 20px 0; }
    .recipient { margin-bottom: 28px; }
    .recipient h3 { font-size: 11px; font-weight: bold; color: #111; margin-bottom: 6px; }
    .recipient p { font-size: 12px; color: #333; line-height: 1.7; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    thead tr { border-bottom: 2px solid #222; }
    th { font-size: 11px; font-weight: bold; padding: 8px 10px; text-align: left; color: #111; }
    th:not(:first-child) { text-align: right; }
    td { padding: 10px 10px; border-bottom: 1px solid #e0e0e0; font-size: 12px; color: #333; }
    td:not(:first-child) { text-align: right; }
    .totals { margin-top: 8px; }
    .total-row { display: flex; justify-content: space-between; padding: 5px 10px; font-size: 12px; color: #333; }
    .total-final { background: #f0f0f0; font-weight: bold; font-size: 14px; color: #111; padding: 10px 10px; margin-top: 4px; border-top: 2px solid #222; }
    .kleinunternehmer { margin-top: 16px; font-size: 11px; color: #555; font-style: italic; }
    .payment { margin-top: 28px; }
    .payment h3 { font-size: 11px; font-weight: bold; color: #111; margin-bottom: 4px; }
    .payment p { font-size: 12px; color: #333; line-height: 1.7; }
    .footer { margin-top: 48px; padding-top: 12px; border-top: 1px solid #ccc; font-size: 10px; color: #888; text-align: center; }
    @media print { body { padding: 20px 30px; } }
    @page { margin: 10mm; size: A4; }
    @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
  </style>
</head>
<body>
  <div class="header">
    <img src="${LOGO_URL}" alt="Augenblick Events" class="logo" />
    <div class="invoice-meta">
      <h1>RECHNUNG</h1>
      <p>
        Rechnungsnummer: ${form.invoiceNumber}<br>
        Rechnungsdatum: ${formatDate(form.issueDate)}<br>
        F&auml;lligkeitsdatum: ${formatDate(form.dueDate)}
      </p>
    </div>
  </div>

  <hr class="divider" />

  <div class="recipient">
    <h3>Rechnungsempf&auml;nger:</h3>
    <p>
      <strong>${form.clientName}</strong><br>
      ${form.clientAddress ? form.clientAddress.replace(/\n/g, "<br>") + "<br>" : ""}
      ${form.clientEmail ? form.clientEmail + "<br>" : ""}
      ${form.clientPhone ? form.clientPhone : ""}
    </p>
  </div>

  <table>
    <thead>
      <tr>
        <th>Beschreibung</th>
        <th style="text-align:center">Menge</th>
        <th style="text-align:right">Preis</th>
        <th style="text-align:right">Gesamt</th>
      </tr>
    </thead>
    <tbody>
      ${itemsHtml}
    </tbody>
  </table>

  <div class="totals">
    ${totalsHtml}
  </div>

  ${kleinunternehmerText}

  <div class="payment">
    <p><strong>Zahlungsbedingungen:</strong><br>${form.notes ? form.notes.replace(/\n/g, "<br>") : "Zahlbar innerhalb von 14 Tagen ab Rechnungsdatum netto."}</p>
    <br>
    <p><strong>Bankverbindung:</strong><br>
    Kontoinhaber: Alper Ko&ccedil;<br>
    IBAN: DE12 1001 1001 2339 9038 26<br>
    BIC: NTSBDEB1XXX<br>
    Bank: N26</p>
  </div>

  <div class="footer">
    Augenblick Events &nbsp;|&nbsp; Rheinhessen &nbsp;|&nbsp; Tel: 0176 64099301 &nbsp;|&nbsp; info@augenblick-events.de &nbsp;|&nbsp; www.augenblick-events.de
  </div>
</body>
</html>`);
    win.document.close();
    setTimeout(() => win.print(), 500);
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
              <Printer className="w-4 h-4 mr-1 md:mr-2" />PDF / Drucken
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
              <h2 className="text-white font-semibold mb-4">Rechnungsempfänger</h2>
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
                <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Adresse (PLZ, Ort)</label>
                <Textarea value={form.clientAddress} onChange={(e) => setForm({ ...form, clientAddress: e.target.value })} className="bg-gray-800 border-gray-700 text-white min-h-[60px]" placeholder="z.B. 65843 Sulzbach (Taunus)" />
              </div>
            </div>

            {/* Line Items */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 md:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-semibold">Positionen</h2>
                <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:bg-gray-800 text-xs" onClick={addItem}>
                  <Plus className="w-3 h-3 mr-1" />Position hinzufügen
                </Button>
              </div>
              <div className="space-y-3">
                {items.map((item, i) => (
                  <div key={i} className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-12 md:col-span-5">
                      {i === 0 && <label className="text-gray-500 text-xs mb-1 block">Beschreibung</label>}
                      <Input value={item.description} onChange={(e) => updateItem(i, "description", e.target.value)} className="bg-gray-800 border-gray-700 text-white text-sm" placeholder="z.B. Fotospiegel Classic Paket" />
                    </div>
                    <div className="col-span-4 md:col-span-2">
                      {i === 0 && <label className="text-gray-500 text-xs mb-1 block">Menge</label>}
                      <Input type="number" min={1} value={item.quantity} onChange={(e) => updateItem(i, "quantity", parseInt(e.target.value) || 1)} className="bg-gray-800 border-gray-700 text-white text-sm" />
                    </div>
                    <div className="col-span-5 md:col-span-3">
                      {i === 0 && <label className="text-gray-500 text-xs mb-1 block">Einzelpreis (€)</label>}
                      <Input type="number" min={0} step={0.01} value={item.unitPrice} onChange={(e) => updateItem(i, "unitPrice", parseFloat(e.target.value) || 0)} className="bg-gray-800 border-gray-700 text-white text-sm" />
                    </div>
                    <div className="col-span-3 md:col-span-2 flex items-center justify-end gap-2">
                      <span className="text-gray-300 text-sm font-medium">{((item.quantity || 0) * (item.unitPrice || 0)).toFixed(2)} €</span>
                      {items.length > 1 && (
                        <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-300 p-1">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 md:p-6">
              <h2 className="text-white font-semibold mb-4">Zahlungshinweis</h2>
              <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="bg-gray-800 border-gray-700 text-white min-h-[80px]" />
              <p className="text-gray-500 text-xs mt-2">Bankverbindung (N26, IBAN: DE12 1001 1001 2339 9038 26) wird automatisch in der Rechnung angezeigt.</p>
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

                {/* Kleinunternehmerregelung Toggle */}
                <div className="flex items-start gap-3 pt-2">
                  <input
                    type="checkbox"
                    id="kleinunternehmer"
                    checked={form.kleinunternehmer}
                    onChange={(e) => setForm({ ...form, kleinunternehmer: e.target.checked, taxRate: e.target.checked ? "0" : "19" })}
                    className="mt-0.5 w-4 h-4 accent-[#C8A96E] cursor-pointer"
                  />
                  <div>
                    <label htmlFor="kleinunternehmer" className="text-white text-sm font-medium cursor-pointer">Kleinunternehmerregelung</label>
                    <p className="text-gray-500 text-xs mt-0.5">§ 19 UStG – keine MwSt. ausweisen</p>
                  </div>
                </div>

                {!form.kleinunternehmer && (
                  <div>
                    <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">MwSt.-Satz (%)</label>
                    <Input type="number" min={0} max={100} value={form.taxRate} onChange={(e) => setForm({ ...form, taxRate: e.target.value })} className="bg-gray-800 border-gray-700 text-white" />
                  </div>
                )}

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
                  <span>{subtotal.toFixed(2)} €</span>
                </div>
                {form.kleinunternehmer ? (
                  <div className="flex justify-between text-gray-500 text-xs italic">
                    <span>MwSt. (§ 19 UStG)</span>
                    <span>entfällt</span>
                  </div>
                ) : (
                  <div className="flex justify-between text-gray-400">
                    <span>MwSt. ({form.taxRate}%)</span>
                    <span>{taxAmount.toFixed(2)} €</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-white text-base pt-2 border-t border-gray-700">
                  <span>Gesamt</span>
                  <span className="text-[#C8A96E]">{total.toFixed(2)} €</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
