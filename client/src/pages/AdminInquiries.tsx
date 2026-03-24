import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import {
  FileText,
  ArrowRight,
  Camera,
  LogOut,
  LayoutDashboard,
  Receipt,
  RefreshCw,
  Search,
  Plus,
  Calendar,
  Mail,
  Phone,
} from "lucide-react";
import { format } from "date-fns";
import { de } from "date-fns/locale";
import { useState } from "react";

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

const FILTER_TABS = [
  { key: "alle", label: "Alle" },
  { key: "neu", label: "Neu" },
  { key: "in_bearbeitung", label: "In Bearbeitung" },
  { key: "angebot_gesendet", label: "Angebot gesendet" },
  { key: "erledigt", label: "Erledigt" },
];

export default function AdminInquiries() {
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();
  const [activeFilter, setActiveFilter] = useState("alle");
  const [search, setSearch] = useState("");

  const { data: inquiries, isLoading } = trpc.inquiry.list.useQuery({
    status: activeFilter === "alle" ? undefined : activeFilter,
  });

  const filtered = (inquiries ?? []).filter((i) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      i.contactName.toLowerCase().includes(q) ||
      i.contactEmail.toLowerCase().includes(q) ||
      (i.contactPhone ?? "").toLowerCase().includes(q) ||
      (i.eventType ?? "").toLowerCase().includes(q)
    );
  });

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
          <button
            onClick={() => navigate("/admin")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white text-sm font-medium transition-colors"
          >
            <LayoutDashboard className="w-4 h-4" />
            Übersicht
          </button>
          <button
            onClick={() => navigate("/admin/anfragen")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#C8A96E]/10 text-[#C8A96E] text-sm font-medium"
          >
            <FileText className="w-4 h-4" />
            Anfragen
          </button>
          <button
            onClick={() => navigate("/admin/rechnungen")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white text-sm font-medium transition-colors"
          >
            <Receipt className="w-4 h-4" />
            Rechnungen
          </button>
        </nav>
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-[#C8A96E]/20 flex items-center justify-center">
              <span className="text-[#C8A96E] text-xs font-bold">
                {user?.name?.charAt(0)?.toUpperCase() ?? "A"}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.name ?? "Admin"}</p>
              <p className="text-gray-500 text-xs truncate">{user?.email ?? ""}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="flex-1 text-gray-400 hover:text-white hover:bg-gray-800 text-xs h-8" onClick={() => navigate("/")}>
              Website
            </Button>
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
              <h1 className="text-xl font-bold text-white">Anfragen</h1>
              <p className="text-gray-400 text-sm mt-0.5">{filtered.length} Anfragen gefunden</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input
                placeholder="Suche nach Name, E-Mail, Telefon..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-gray-900 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#C8A96E]"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === tab.key
                    ? "bg-[#C8A96E] text-white"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Inquiries Table */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
            {isLoading ? (
              <div className="p-8 text-center">
                <RefreshCw className="w-6 h-6 text-gray-600 animate-spin mx-auto" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-12 text-center">
                <FileText className="w-12 h-12 text-gray-700 mx-auto mb-3" />
                <p className="text-gray-400 font-medium">Keine Anfragen gefunden</p>
                <p className="text-gray-600 text-sm mt-1">Versuche einen anderen Filter oder Suchbegriff.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-800">
                {/* Header */}
                <div className="px-6 py-3 grid grid-cols-12 gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="col-span-3">Kunde</div>
                  <div className="col-span-2">Kontakt</div>
                  <div className="col-span-2">Event-Datum</div>
                  <div className="col-span-2">Paket</div>
                  <div className="col-span-2">Status</div>
                  <div className="col-span-1"></div>
                </div>
                {filtered.map((inquiry) => (
                  <div
                    key={inquiry.id}
                    className="px-6 py-4 grid grid-cols-12 gap-4 items-center hover:bg-gray-800/50 cursor-pointer transition-colors"
                    onClick={() => navigate(`/admin/anfragen/${inquiry.id}`)}
                  >
                    <div className="col-span-3 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#C8A96E]/10 flex items-center justify-center shrink-0">
                        <span className="text-[#C8A96E] text-sm font-bold">
                          {inquiry.contactName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-white font-medium truncate">{inquiry.contactName}</p>
                        <p className="text-gray-500 text-xs truncate">{inquiry.eventType ?? "—"}</p>
                      </div>
                    </div>
                    <div className="col-span-2 space-y-1">
                      <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                        <Mail className="w-3 h-3 shrink-0" />
                        <span className="truncate">{inquiry.contactEmail}</span>
                      </div>
                      {inquiry.contactPhone && (
                        <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                          <Phone className="w-3 h-3 shrink-0" />
                          <span>{inquiry.contactPhone}</span>
                        </div>
                      )}
                    </div>
                    <div className="col-span-2">
                      {inquiry.eventDate ? (
                        <div className="flex items-center gap-1.5 text-gray-300 text-sm">
                          <Calendar className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                          {inquiry.eventDate}
                        </div>
                      ) : (
                        <span className="text-gray-600 text-sm">—</span>
                      )}
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-300 text-sm capitalize">{inquiry.packageSelected ?? "—"}</span>
                    </div>
                    <div className="col-span-2">
                      <Badge className={`${STATUS_COLORS[inquiry.status]} border text-xs`}>
                        {STATUS_LABELS[inquiry.status]}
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
