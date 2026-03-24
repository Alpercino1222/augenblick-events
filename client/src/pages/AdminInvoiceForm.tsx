import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocation, useParams, useSearch } from "wouter";
import {
  FileText,
  Camera,
  LogOut,
  LayoutDashboard,
  Receipt,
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
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    status: "draft" as "draft" | "sent" | "paid" | "cancelled",
  });

  const [items, setItems] = useState<LineItem[]>([
    { description: prefillPackage ? `Fotospiegel-Verleih Paket "${prefillPackage}"` : "Fotospiegel-Verleih", quantity: 1, unitPrice: 349 },
    { description: "Auf- und Abbau inkl. Einweisung", quantity: 1, unitPrice: 0 },
  ]);

  // Load next invoice number
  useEffect(() => {
    if (nextNumber && !isEdit) {
      setForm((f) => ({ ...f, invoiceNumber: nextNumber }));
    }
  }, [nextNumber, isEdit]);

  // Load existing invoice for editing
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
        taxRate: existingInvoice.taxRate ?? "19",
        notes: existingInvoice.notes ?? "",
        issueDate: existingInvoice.issueDate ?? "",
        dueDate: existingInvoice.dueDate ?? "",
        status: (existingInvoice.status ?? "draft") as any,
      });
      try {
        setItems(JSON.parse(existingInvoice.items ?? "[]"));
      } catch {
        setItems([]);
      }
    }
  }, [existingInvoice]);

  const subtotal = items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const taxAmount = subtotal * (parseFloat(form.taxRate) / 100);
  const total = subtotal + taxAmount;

  const utils = trpc.useUtils();
  const createMutation = trpc.invoice.create.useMutation({
    onSuccess: () => {
      toast.success("Rechnung erstellt!");
      utils.invoice.list.invalidate();
      navigate("/admin/rechnungen");
    },
    onError: () => toast.error("Fehler beim Erstellen"),
  });

  const updateMutation = trpc.invoice.update.useMutation({
    onSuccess: () => {
      toast.success("Rechnung gespeichert!");
      utils.invoice.list.invalidate();
    },
    onError: () => toast.error("Fehler beim Speichern"),
  });

  const handleSave = () => {
    const payload = {
      invoiceNumber: form.invoiceNumber,
      clientName: form.clientName,
      clientEmail: form.clientEmail || undefined,
      clientPhone: form.clientPhone || undefined,
      clientAddress: form.clientAddress || undefined,
      eventDate: form.eventDate || undefined,
      eventDescription: form.eventDescription || undefined,
      items: JSON.stringify(items),
      subtotal: subtotal.toFixed(2),
      taxRate: form.taxRate,
      taxAmount: taxAmount.toFixed(2),
      total: total.toFixed(2),
      notes: form.notes || undefined,
      issueDate: form.issueDate || undefined,
      dueDate: form.dueDate || undefined,
    };

    if (isEdit && invoiceId) {
      updateMutation.mutate({ id: invoiceId, ...payload, status: form.status });
    } else {
      createMutation.mutate({ ...payload, inquiryId: prefillInquiryId });
    }
  };

  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = document.getElementById("invoice-print-area");
    if (!printContent) return;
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
          .company-name { font-size: 24px; font-weight: bold; color: #1a1a1a; }
          .company-sub { color: #C8A96E; font-size: 13px; margin-top: 2px; }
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
            <div class="company-name">AUGENBLICK</div>
            <div class="company-sub">events</div>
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
                <td class="text-right">${item.unitPrice.toFixed(2)} €</td>
                <td class="text-right">${(item.quantity * item.unitPrice).toFixed(2)} €</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <div class="totals">
          <div class="totals-row"><span>Nettobetrag</span><span>${subtotal.toFixed(2)} €</span></div>
          <div class="totals-row"><span>MwSt. ${form.taxRate}%</span><span>${taxAmount.toFixed(2)} €</span></div>
          <div class="totals-row total"><span>Gesamtbetrag</span><span>${total.toFixed(2)} €</span></div>
        </div>
        ${form.notes ? `<div class="notes">${form.notes.replace(/\n/g, "<br>")}</div>` : ""}
        <div class="footer">
          Augenblick Events · Rheinhessen · info@augenblick-events.de · www.augenblick-events.de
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
    <div className="min-h-screen bg-gray-950 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C8A96E]/10 border border-[#C8A96E]/20 flex items-center justify-center">
              <Camera className="w-5 h-5 text-[#C8A96E]" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Augenblick</p>
              <p className="text-gray-500 text-xs">Admin Panel</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <button onClick={() => navigate("/admin")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white text-sm font-medium transition-colors">
            <LayoutDashboard className="w-4 h-4" />Übersicht
          </button>
          <button onClick={() => navigate("/admin/anfragen")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white text-sm font-medium transition-colors">
            <FileText className="w-4 h-4" />Anfragen
          </button>
          <button onClick={() => navigate("/admin/rechnungen")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#C8A96E]/10 text-[#C8A96E] text-sm font-medium">
            <Receipt className="w-4 h-4" />Rechnungen
          </button>
        </nav>
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-[#C8A96E]/20 flex items-center justify-center">
              <span className="text-[#C8A96E] text-xs font-bold">{user?.name?.charAt(0)?.toUpperCase() ?? "A"}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.name ?? "Admin"}</p>
              <p className="text-gray-500 text-xs truncate">{user?.email ?? ""}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="flex-1 text-gray-400 hover:text-white hover:bg-gray-800 text-xs h-8" onClick={() => navigate("/")}>Website</Button>
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-red-400 hover:bg-gray-800 h-8 w-8 p-0" onClick={() => logout()}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="bg-gray-900 border-b border-gray-800 px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white" onClick={() => navigate("/admin/rechnungen")}>
                <ArrowLeft className="w-4 h-4 mr-1" />Zurück
              </Button>
              <div>
                <h1 className="text-xl font-bold text-white">{isEdit ? "Rechnung bearbeiten" : "Neue Rechnung"}</h1>
                <p className="text-gray-400 text-sm mt-0.5">{form.invoiceNumber}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white" onClick={handlePrint}>
                <Printer className="w-4 h-4 mr-2" />Drucken / PDF
              </Button>
              <Button className="bg-[#C8A96E] hover:bg-[#B8995E] text-white" onClick={handleSave} disabled={isPending}>
                {isPending ? <RefreshCw className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                Speichern
              </Button>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-3 gap-6">
            {/* Left: Invoice Form */}
            <div className="col-span-2 space-y-6">
              {/* Client Info */}
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h2 className="text-white font-semibold mb-4">Kundendaten</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Name *</label>
                    <Input value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} className="bg-gray-800 border-gray-700 text-white" placeholder="Max Mustermann" />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">E-Mail</label>
                    <Input value={form.clientEmail} onChange={(e) => setForm({ ...form, clientEmail: e.target.value })} className="bg-gray-800 border-gray-700 text-white" placeholder="max@beispiel.de" />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Telefon</label>
                    <Input value={form.clientPhone} onChange={(e) => setForm({ ...form, clientPhone: e.target.value })} className="bg-gray-800 border-gray-700 text-white" placeholder="0176 12345678" />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Event-Datum</label>
                    <Input type="date" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} className="bg-gray-800 border-gray-700 text-white" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Adresse</label>
                    <Textarea value={form.clientAddress} onChange={(e) => setForm({ ...form, clientAddress: e.target.value })} className="bg-gray-800 border-gray-700 text-white min-h-[80px] resize-none" placeholder="Straße, PLZ Ort" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1.5 block">Leistungsbeschreibung</label>
                    <Input value={form.eventDescription} onChange={(e) => setForm({ ...form, eventDescription: e.target.value })} className="bg-gray-800 border-gray-700 text-white" placeholder="z.B. Fotospiegel-Verleih Hochzeit" />
                  </div>
                </div>
              </div>

              {/* Line Items */}
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-white font-semibold">Positionen</h2>
                  <Button size="sm" variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 text-xs h-8" onClick={addItem}>
                    <Plus className="w-3 h-3 mr-1" />Position hinzufügen
                  </Button>
                </div>
                <div className="space-y-3">
                  {/* Header */}
                  <div className="grid grid-cols-12 gap-3 text-xs font-medium text-gray-500 uppercase tracking-wider px-1">
                    <div className="col-span-6">Beschreibung</div>
                    <div className="col-span-2 text-right">Menge</div>
                    <div className="col-span-3 text-right">Einzelpreis (€)</div>
                    <div className="col-span-1"></div>
                  </div>
                  {items.map((item, i) => (
                    <div key={i} className="grid grid-cols-12 gap-3 items-center">
                      <div className="col-span-6">
                        <Input
                          value={item.description}
                          onChange={(e) => updateItem(i, "description", e.target.value)}
                          className="bg-gray-800 border-gray-700 text-white text-sm h-9"
                          placeholder="Leistungsbeschreibung"
                        />
                      </div>
                      <div className="col-span-2">
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(i, "quantity", parseFloat(e.target.value) || 0)}
                          className="bg-gray-800 border-gray-700 text-white text-sm h-9 text-right"
                          min="0"
                        />
                      </div>
                      <div className="col-span-3">
                        <Input
                          type="number"
                          value={item.unitPrice}
                          onChange={(e) => updateItem(i, "unitPrice", parseFloat(e.target.value) || 0)}
                          className="bg-gray-800 border-gray-700 text-white text-sm h-9 text-right"
                          min="0"
                          step="0.01"
                        />
                      </div>
                      <div className="col-span-1 flex justify-end">
                        <Button variant="ghost" size="sm" className="text-gray-600 hover:text-red-400 h-9 w-9 p-0" onClick={() => removeItem(i)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="mt-6 pt-4 border-t border-gray-800 space-y-2">
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Nettobetrag</span>
                    <span>{subtotal.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between items-center text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <span>MwSt.</span>
                      <Input
                        type="number"
                        value={form.taxRate}
                        onChange={(e) => setForm({ ...form, taxRate: e.target.value })}
                        className="bg-gray-800 border-gray-700 text-white text-sm h-7 w-16 text-right"
                      />
                      <span>%</span>
                    </div>
                    <span>{taxAmount.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-white pt-2 border-t border-gray-700">
                    <span>Gesamtbetrag</span>
                    <span className="text-[#C8A96E]">{total.toFixed(2)} €</span>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h2 className="text-white font-semibold mb-4">Notizen / Zahlungsbedingungen</h2>
                <Textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="bg-gray-800 border-gray-700 text-white min-h-[100px] resize-none"
                  placeholder="Zahlungsbedingungen, Bankdaten, etc."
                />
              </div>
            </div>

            {/* Right: Meta */}
            <div className="space-y-6">
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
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
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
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
                  <div className="flex justify-between text-gray-400">
                    <span>MwSt. ({form.taxRate}%)</span>
                    <span>{taxAmount.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between font-bold text-white text-base pt-2 border-t border-gray-700">
                    <span>Gesamt</span>
                    <span className="text-[#C8A96E]">{total.toFixed(2)} €</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
