import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Eye, EyeOff } from "lucide-react";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663234853310/VNEAZQM38qzAD6TzimHaYW/logo-cropped_165e020d.png";

export default function AdminLogin() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const loginMutation = trpc.auth.adminLogin.useMutation({
    onSuccess: () => {
      window.location.href = "/admin";
    },
    onError: (err) => {
      setError(err.message || "Falsches Passwort. Bitte versuche es erneut.");
    },
  });

  useEffect(() => {
    if (!loading && user) {
      navigate("/admin");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#1a1a2e" }}>
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#C8A96E]" />
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!password.trim()) {
      setError("Bitte gib dein Passwort ein.");
      return;
    }
    loginMutation.mutate({ password });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "linear-gradient(135deg, #0d0d1a 0%, #1a1a2e 50%, #0d0d1a 100%)" }}
    >
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-6">
          <img
            src={LOGO_URL}
            alt="Augenblick Events"
            className="h-16 w-auto mx-auto filter invert"
            style={{ filter: "brightness(0) invert(1)" }}
          />
          <p className="text-[#C8A96E] text-xs tracking-widest uppercase mt-2 font-medium">Admin Dashboard</p>
        </div>

        {/* Login Card */}
        <div
          className="rounded-xl p-6"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(200,169,110,0.2)" }}
        >
          <h2 className="text-white text-base font-semibold mb-1">Anmelden</h2>
          <p className="text-gray-400 text-xs mb-5">Nur für autorisierte Mitarbeiter</p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Passwort"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-10 text-sm rounded-lg pr-10"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#fff",
                }}
                autoComplete="current-password"
                disabled={loginMutation.isPending}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <p className="text-red-400 text-xs">{error}</p>
            )}

            <Button
              type="submit"
              className="w-full h-10 text-sm font-semibold rounded-lg"
              style={{ background: "#C8A96E", color: "#fff" }}
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white" />
                  Anmelden...
                </span>
              ) : "Anmelden"}
            </Button>
          </form>

          <div className="mt-4 pt-4 border-t text-center" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
            <a href="/" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
              ← Zurück zur Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
