import { trpc } from "@/lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import AdminLayout from "@/components/AdminLayout";
import {
  FileText,
  ArrowRight,
  RefreshCw,
  Search,
  Calendar,
  Mail,
  Phone,
} from "lucide-react";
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
    <AdminLayout activePath="/admin/anfragen">
      <div className="bg-gray-900 border-b border-gray-800 px-4 sm:px-8 py-5">
        <h1 className="text-xl font-bold text-white">Anfragen</h1>
        <p className="text-gray-400 text-sm mt-0.5">{filtered.length} Anfragen gefunden</p>
      </div>

      <div className="p-4 sm:p-8">
        {/* Search */}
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
              className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                activeFilter === tab.key
                  ? "bg-[#C8A96E] text-white"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Inquiries List */}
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
              {/* Desktop Header - hidden on mobile */}
              <div className="hidden lg:grid px-6 py-3 grid-cols-12 gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="col-span-3">Kunde</div>
                <div className="col-span-2">Kontakt</div>
                <div className="col-span-2">Event-Datum</div>
                <div className="col-span-2">Paket</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-1"></div>
              </div>

              {filtered.map((inquiry) => (
                <div key={inquiry.id}>
                  {/* Desktop row */}
                  <div
                    className="hidden lg:grid px-6 py-4 grid-cols-12 gap-4 items-center hover:bg-gray-800/50 cursor-pointer transition-colors"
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

                  {/* Mobile card */}
                  <div
                    className="lg:hidden px-4 py-4 hover:bg-gray-800/50 cursor-pointer transition-colors flex items-center gap-3"
                    onClick={() => navigate(`/admin/anfragen/${inquiry.id}`)}
                  >
                    <div className="w-10 h-10 rounded-full bg-[#C8A96E]/10 flex items-center justify-center shrink-0">
                      <span className="text-[#C8A96E] text-sm font-bold">
                        {inquiry.contactName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate text-sm">{inquiry.contactName}</p>
                      <p className="text-gray-500 text-xs truncate">{inquiry.eventType ?? inquiry.contactEmail}</p>
                      {inquiry.eventDate && (
                        <p className="text-gray-500 text-xs mt-0.5">{inquiry.eventDate}</p>
                      )}
                    </div>
                    <div className="shrink-0 text-right">
                      <Badge className={`${STATUS_COLORS[inquiry.status]} border text-[10px] px-2 py-0.5`}>
                        {STATUS_LABELS[inquiry.status]}
                      </Badge>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-600 shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
