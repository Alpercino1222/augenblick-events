import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import {
  FileText,
  Camera,
  LogOut,
  LayoutDashboard,
  Receipt,
  RefreshCw,
  Plus,
  ArrowRight,
  Euro,
} from "lucide-react";
import { format } from "date-fns";
import { de } from "date-fns/locale";

const INVOICE_STATUS_COLORS: Record<string, string> = {
  draft: "bg-gray-100 text-gray-700 border-gray-200",
  sent: "bg-blue-100 text-blue-800 border-blue-200",
  paid: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
};

const INVOICE_STATUS_LABELS: Record<string, string> = {
  draft: "Entwurf",
  sent: "Gesendet",
  paid: "Bezahlt",
  cancelled: "Storniert",
};

export default function AdminInvoices() {
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();

  const { data: invoices, isLoading } = trpc.invoice.list.useQuery();

  const totalRevenue = (invoices ?? [])
    .filter((i) => i.status === "paid")
    .reduce((sum, i) => sum + parseFloat(i.total ?? "0"), 0);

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
            <div>
              <h1 className="text-xl font-bold text-white">Rechnungen</h1>
              <p className="text-gray-400 text-sm mt-0.5">{(invoices ?? []).length} Rechnungen gesamt</p>
            </div>
            <Button
              className="bg-[#C8A96E] hover:bg-[#B8995E] text-white"
              onClick={() => navigate("/admin/rechnungen/neu")}
            >
              <Plus className="w-4 h-4 mr-2" />Neue Rechnung
            </Button>
          </div>
        </div>

        <div className="p-8">
          {/* Revenue Summary */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 mb-3">
                <Euro className="w-5 h-5" />
              </div>
              <p className="text-3xl font-bold text-white">{totalRevenue.toFixed(2)} €</p>
              <p className="text-gray-400 text-sm mt-1">Gesamtumsatz (bezahlt)</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-3">
                <Receipt className="w-5 h-5" />
              </div>
              <p className="text-3xl font-bold text-white">{(invoices ?? []).filter(i => i.status === "sent").length}</p>
              <p className="text-gray-400 text-sm mt-1">Ausstehende Zahlungen</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-[#C8A96E]/10 flex items-center justify-center text-[#C8A96E] mb-3">
                <FileText className="w-5 h-5" />
              </div>
              <p className="text-3xl font-bold text-white">{(invoices ?? []).filter(i => i.status === "draft").length}</p>
              <p className="text-gray-400 text-sm mt-1">Entwürfe</p>
            </div>
          </div>

          {/* Invoices Table */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
            {isLoading ? (
              <div className="p-8 text-center">
                <RefreshCw className="w-6 h-6 text-gray-600 animate-spin mx-auto" />
              </div>
            ) : !invoices || invoices.length === 0 ? (
              <div className="p-12 text-center">
                <Receipt className="w-12 h-12 text-gray-700 mx-auto mb-3" />
                <p className="text-gray-400 font-medium">Noch keine Rechnungen</p>
                <p className="text-gray-600 text-sm mt-1 mb-4">Erstelle deine erste Rechnung.</p>
                <Button className="bg-[#C8A96E] hover:bg-[#B8995E] text-white" onClick={() => navigate("/admin/rechnungen/neu")}>
                  <Plus className="w-4 h-4 mr-2" />Erste Rechnung erstellen
                </Button>
              </div>
            ) : (
              <div className="divide-y divide-gray-800">
                <div className="px-6 py-3 grid grid-cols-12 gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="col-span-2">Rechnungs-Nr.</div>
                  <div className="col-span-3">Kunde</div>
                  <div className="col-span-2">Event-Datum</div>
                  <div className="col-span-2">Betrag</div>
                  <div className="col-span-2">Status</div>
                  <div className="col-span-1"></div>
                </div>
                {invoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="px-6 py-4 grid grid-cols-12 gap-4 items-center hover:bg-gray-800/50 cursor-pointer transition-colors"
                    onClick={() => navigate(`/admin/rechnungen/${invoice.id}`)}
                  >
                    <div className="col-span-2">
                      <p className="text-[#C8A96E] font-mono text-sm font-medium">{invoice.invoiceNumber}</p>
                      <p className="text-gray-600 text-xs">{format(new Date(invoice.createdAt), "dd.MM.yyyy")}</p>
                    </div>
                    <div className="col-span-3">
                      <p className="text-white font-medium truncate">{invoice.clientName}</p>
                      <p className="text-gray-500 text-xs truncate">{invoice.clientEmail ?? "—"}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-gray-300 text-sm">{invoice.eventDate ?? "—"}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-white font-semibold">{parseFloat(invoice.total ?? "0").toFixed(2)} €</p>
                      <p className="text-gray-500 text-xs">inkl. MwSt.</p>
                    </div>
                    <div className="col-span-2">
                      <Badge className={`${INVOICE_STATUS_COLORS[invoice.status]} border text-xs`}>
                        {INVOICE_STATUS_LABELS[invoice.status]}
                      </Badge>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <ArrowRight className="w-4 h-4 text-gray-600" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
