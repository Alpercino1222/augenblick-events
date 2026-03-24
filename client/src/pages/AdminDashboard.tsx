import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import AdminLayout from "@/components/AdminLayout";
import {
  Users,
  FileText,
  CheckCircle,
  Clock,
  TrendingUp,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { format } from "date-fns";
import { de } from "date-fns/locale";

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

export default function AdminDashboard() {
  const { user } = useAuth();
  const [, navigate] = useLocation();

  const { data: stats, isLoading: statsLoading } = trpc.dashboard.stats.useQuery();
  const { data: recentInquiries, isLoading: inquiriesLoading } = trpc.dashboard.recentInquiries.useQuery();

  return (
    <AdminLayout activePath="/admin">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-4 sm:px-8 py-5">
        <h1 className="text-xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-0.5">Willkommen zurück, {user?.name?.split(" ")[0] ?? "Admin"}!</p>
      </div>

      <div className="p-4 sm:p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <StatCard
            label="Anfragen gesamt"
            value={statsLoading ? "..." : String(stats?.total ?? 0)}
            icon={<Users className="w-5 h-5" />}
            color="text-blue-400"
            bg="bg-blue-500/10"
          />
          <StatCard
            label="Neue Anfragen"
            value={statsLoading ? "..." : String(stats?.neu ?? 0)}
            icon={<TrendingUp className="w-5 h-5" />}
            color="text-[#C8A96E]"
            bg="bg-[#C8A96E]/10"
          />
          <StatCard
            label="In Bearbeitung"
            value={statsLoading ? "..." : String(stats?.in_bearbeitung ?? 0)}
            icon={<Clock className="w-5 h-5" />}
            color="text-yellow-400"
            bg="bg-yellow-500/10"
          />
          <StatCard
            label="Erledigt"
            value={statsLoading ? "..." : String(stats?.erledigt ?? 0)}
            icon={<CheckCircle className="w-5 h-5" />}
            color="text-green-400"
            bg="bg-green-500/10"
          />
        </div>

        {/* Recent Inquiries */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="px-4 sm:px-6 py-4 border-b border-gray-800 flex items-center justify-between">
            <h2 className="text-white font-semibold">Letzte Anfragen</h2>
            <Button
              variant="ghost"
              size="sm"
              className="text-[#C8A96E] hover:text-[#C8A96E] hover:bg-[#C8A96E]/10 text-xs"
              onClick={() => navigate("/admin/anfragen")}
            >
              Alle anzeigen
              <ArrowRight className="w-3 h-3 ml-1" />
            </Button>
          </div>

          {inquiriesLoading ? (
            <div className="p-8 text-center">
              <RefreshCw className="w-6 h-6 text-gray-600 animate-spin mx-auto" />
            </div>
          ) : !recentInquiries || recentInquiries.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-12 h-12 text-gray-700 mx-auto mb-3" />
              <p className="text-gray-400 font-medium">Noch keine Anfragen</p>
              <p className="text-gray-600 text-sm mt-1">Anfragen vom Kontaktformular erscheinen hier.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-800">
              {recentInquiries.map((inquiry) => (
                <div
                  key={inquiry.id}
                  className="px-4 sm:px-6 py-4 hover:bg-gray-800/50 cursor-pointer transition-colors flex items-center gap-3 sm:gap-4"
                  onClick={() => navigate(`/admin/anfragen/${inquiry.id}`)}
                >
                  <div className="w-10 h-10 rounded-full bg-[#C8A96E]/10 flex items-center justify-center shrink-0">
                    <span className="text-[#C8A96E] text-sm font-bold">
                      {inquiry.contactName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{inquiry.contactName}</p>
                    <p className="text-gray-400 text-sm truncate">{inquiry.contactEmail}</p>
                  </div>
                  <div className="text-right shrink-0 hidden sm:block">
                    <Badge className={`${STATUS_COLORS[inquiry.status]} border text-xs mb-1`}>
                      {STATUS_LABELS[inquiry.status]}
                    </Badge>
                    <p className="text-gray-600 text-xs">
                      {format(new Date(inquiry.createdAt), "dd. MMM", { locale: de })}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-600 shrink-0" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

function StatCard({
  label,
  value,
  icon,
  color,
  bg,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
}) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 sm:p-5">
      <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center ${color} mb-3`}>
        {icon}
      </div>
      <p className="text-2xl sm:text-3xl font-bold text-white">{value}</p>
      <p className="text-gray-400 text-xs sm:text-sm mt-1">{label}</p>
    </div>
  );
}
