import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocation, useParams } from "wouter";
import {
  FileText,
  Camera,
  LogOut,
  LayoutDashboard,
  Receipt,
  RefreshCw,
  ArrowLeft,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Package,
  MessageSquare,
  Save,
  Plus,
  ExternalLink,
} from "lucide-react";
import { format } from "date-fns";
import { de } from "date-fns/locale";
import { useState } from "react";
import { toast } from "sonner";

const STATUS_COLORS: Record<string, string> = {
  neu: "bg-blue-100 text-blue-800 border-blue-200",
  in_bearbeitung: "bg-yellow-100 text-yellow-800 border-yellow-200",
  angebot_gesendet: "bg-purple-100 text-purple-800 border-purple-200",
  abgelehnt: "bg-red-100 text-red-800 border-red-200",
  erledigt: "bg-green-100 text-green-800 border-green-200",
};

const STATUS_LABELS: Record<string, string> = {
  neu: "Neu",
  in_bearbeitung: "In Bearbeitung",
  angebot_gesendet: "Angebot gesendet",
  abgelehnt: "Abgelehnt",
  erledigt: "Erledigt",
};

export default function AdminInquiryDetail() {
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();
  const params = useParams<{ id: string }>();
  const id = parseInt(params.id ?? "0");

  const { data: inquiry, isLoading, refetch } = trpc.inquiry.get.useQuery({ id });
  const { data: invoices } = trpc.invoice.byInquiry.useQuery({ inquiryId: id }, { enabled: !!id });

  const [notes, setNotes] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const utils = trpc.useUtils();
  const updateMutation = trpc.inquiry.update.useMutation({
    onSuccess: () => {
      toast.success("Anfrage aktualisiert");
      refetch();
      utils.dashboard.stats.invalidate();
      utils.dashboard.recentInquiries.invalidate();
    },
    onError: () => toast.error("Fehler beim Speichern"),
  });

  const handleSave = () => {
    updateMutation.mutate({
      id,
      ...(status !== null ? { status: status as any } : {}),
      ...(notes !== null ? { internalNotes: notes } : {}),
    });
  };

  const currentStatus = status ?? inquiry?.status ?? "neu";
  const currentNotes = notes ?? inquiry?.internalNotes ?? "";

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <RefreshCw className="w-6 h-6 text-gray-600 animate-spin" />
      </div>
    );
  }

  if (!inquiry) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Anfrage nicht gefunden</p>
          <Button onClick={() => navigate("/admin/anfragen")} variant="outline">Zurück</Button>
        </div>
      </div>
    );
  }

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
          <button onClick={() => navigate("/admin/anfragen")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#C8A96E]/10 text-[#C8A96E] text-sm font-medium">
            <FileText className="w-4 h-4" />Anfragen
          </button>
          <button onClick={() => navigate("/admin/rechnungen")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white text-sm font-medium transition-colors">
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
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white" onClick={() => navigate("/admin/anfragen")}>
              <ArrowLeft className="w-4 h-4 mr-1" />Zurück
            </Button>
            <div>
              <h1 className="text-xl font-bold text-white">{inquiry.contactName}</h1>
              <p className="text-gray-400 text-sm mt-0.5">
                Anfrage #{inquiry.id} · Eingegangen am {format(new Date(inquiry.createdAt), "dd. MMMM yyyy", { locale: de })}
              </p>
            </div>
          </div>
        </div>

        <div className="p-8 grid grid-cols-3 gap-6">
          {/* Left: Details */}
          <div className="col-span-2 space-y-6">
            {/* Contact Info */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h2 className="text-white font-semibold mb-4">Kontaktdaten</h2>
              <div className="grid grid-cols-2 gap-4">
                <InfoRow icon={<Mail className="w-4 h-4" />} label="E-Mail" value={inquiry.contactEmail} href={`mailto:${inquiry.contactEmail}`} />
                <InfoRow icon={<Phone className="w-4 h-4" />} label="Telefon" value={inquiry.contactPhone ?? "—"} href={inquiry.contactPhone ? `tel:${inquiry.contactPhone}` : undefined} />
                <InfoRow icon={<Calendar className="w-4 h-4" />} label="Event-Datum" value={inquiry.eventDate ?? "—"} />
                <InfoRow icon={<MapPin className="w-4 h-4" />} label="Veranstaltungsort" value={inquiry.eventLocation ?? "—"} />
                <InfoRow icon={<Package className="w-4 h-4" />} label="Gewähltes Paket" value={inquiry.packageSelected ?? "—"} />
                <InfoRow icon={<FileText className="w-4 h-4" />} label="Event-Typ" value={inquiry.eventType ?? "—"} />
              </div>
            </div>

            {/* Message */}
            {inquiry.message && (
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h2 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-gray-400" />Nachricht des Kunden
                </h2>
                <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{inquiry.message}</p>
              </div>
            )}

            {/* Invoices */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-semibold">Rechnungen</h2>
                <Button
                  size="sm"
                  className="bg-[#C8A96E] hover:bg-[#B8995E] text-white text-xs h-8"
                  onClick={() => navigate(`/admin/rechnungen/neu?inquiryId=${inquiry.id}&name=${encodeURIComponent(inquiry.contactName)}&email=${encodeURIComponent(inquiry.contactEmail)}&phone=${encodeURIComponent(inquiry.contactPhone ?? "")}&eventDate=${encodeURIComponent(inquiry.eventDate ?? "")}&package=${encodeURIComponent(inquiry.packageSelected ?? "")}`)}
                >
                  <Plus className="w-3 h-3 mr-1" />Rechnung erstellen
                </Button>
              </div>
              {!invoices || invoices.length === 0 ? (
                <p className="text-gray-500 text-sm">Noch keine Rechnungen für diese Anfrage.</p>
              ) : (
                <div className="space-y-2">
                  {invoices.map((inv) => (
                    <div key={inv.id} className="flex items-center justify-between p-3 bg-gray-800 rounded-xl">
                      <div>
                        <p className="text-white text-sm font-medium">{inv.invoiceNumber}</p>
                        <p className="text-gray-400 text-xs">{inv.total} € · {format(new Date(inv.createdAt), "dd.MM.yyyy")}</p>
                      </div>
                      <Button variant="ghost" size="sm" className="text-[#C8A96E] hover:text-[#C8A96E] h-8 text-xs" onClick={() => navigate(`/admin/rechnungen/${inv.id}`)}>
                        <ExternalLink className="w-3 h-3 mr-1" />Öffnen
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Status & Notes */}
          <div className="space-y-6">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h2 className="text-white font-semibold mb-4">Status & Bearbeitung</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2 block">Status</label>
                  <Select value={currentStatus} onValueChange={(v) => setStatus(v)}>
                    <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
                      {Object.entries(STATUS_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key} className="text-white hover:bg-gray-700">{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2 block">Interne Notizen</label>
                  <Textarea
                    value={currentNotes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Notizen für das Team..."
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-600 min-h-[120px] resize-none"
                  />
                </div>
                <Button
                  className="w-full bg-[#C8A96E] hover:bg-[#B8995E] text-white h-10"
                  onClick={handleSave}
                  disabled={updateMutation.isPending}
                >
                  {updateMutation.isPending ? <RefreshCw className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                  Speichern
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h2 className="text-white font-semibold mb-4">Schnellaktionen</h2>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white text-xs h-9" asChild>
                  <a href={`mailto:${inquiry.contactEmail}?subject=Deine Anfrage bei Augenblick Events`}>
                    <Mail className="w-3.5 h-3.5 mr-2" />E-Mail schreiben
                  </a>
                </Button>
                {inquiry.contactPhone && (
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white text-xs h-9" asChild>
                    <a href={`tel:${inquiry.contactPhone}`}>
                      <Phone className="w-3.5 h-3.5 mr-2" />Anrufen
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function InfoRow({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  return (
    <div>
      <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1 flex items-center gap-1.5">
        <span className="text-gray-600">{icon}</span>{label}
      </p>
      {href ? (
        <a href={href} className="text-[#C8A96E] hover:underline text-sm">{value}</a>
      ) : (
        <p className="text-gray-200 text-sm">{value}</p>
      )}
    </div>
  );
}
