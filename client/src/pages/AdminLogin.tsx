import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { Camera, Lock } from "lucide-react";

export default function AdminLogin() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (!loading && user) {
      navigate("/admin");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C8A96E]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#C8A96E]/10 border border-[#C8A96E]/20 mb-4">
            <Camera className="w-8 h-8 text-[#C8A96E]" />
          </div>
          <h1 className="text-2xl font-bold text-white">Augenblick Events</h1>
          <p className="text-gray-400 mt-1">Admin Dashboard</p>
        </div>

        {/* Login Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#C8A96E]/10 flex items-center justify-center">
              <Lock className="w-5 h-5 text-[#C8A96E]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Anmelden</h2>
              <p className="text-sm text-gray-400">Nur für autorisierte Mitarbeiter</p>
            </div>
          </div>

          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            Melde dich mit deinem Manus-Konto an, um auf das Admin-Dashboard zuzugreifen.
          </p>

          <Button
            className="w-full bg-[#C8A96E] hover:bg-[#B8995E] text-white h-12 rounded-xl font-semibold"
            onClick={() => window.location.href = getLoginUrl("/admin")}
          >
            Mit Manus anmelden
          </Button>

          <div className="mt-6 pt-6 border-t border-gray-800 text-center">
            <a href="/" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              ← Zurück zur Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
