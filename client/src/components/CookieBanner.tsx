import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already consented
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Show banner after a short delay
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const declineCookies = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] animate-in slide-in-from-bottom-full duration-500">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
        <div className="flex-1 text-sm text-gray-600">
          <p>
            Wir nutzen Cookies, um dir das beste Erlebnis auf unserer Website zu bieten. 
            Einige sind technisch notwendig, andere helfen uns, unser Angebot zu verbessern. 
            Weitere Informationen findest du in unserer <Link href="/datenschutz" className="text-primary hover:underline">Datenschutzerklärung</Link>.
          </p>
        </div>
        <div className="flex gap-3 shrink-0 w-full md:w-auto">
          <Button 
            variant="outline" 
            onClick={declineCookies}
            className="flex-1 md:flex-none border-gray-200 hover:bg-gray-50"
          >
            Ablehnen
          </Button>
          <Button 
            onClick={acceptCookies}
            className="flex-1 md:flex-none bg-primary text-white hover:bg-primary/90"
          >
            Alle akzeptieren
          </Button>
        </div>
      </div>
    </div>
  );
}
