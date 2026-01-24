import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle } from "lucide-react";

export default function Danke() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center">
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl max-w-lg w-full border border-gray-100">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
          <CheckCircle className="w-10 h-10" />
        </div>
        
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-gray-900">
          Vielen Dank!
        </h1>
        
        <p className="text-lg text-gray-600 mb-8">
          Deine Anfrage wurde erfolgreich gesendet. Wir melden uns so schnell wie möglich bei dir.
        </p>
        
        <Button size="lg" className="bg-primary text-white hover:bg-primary/90 rounded-xl h-12 px-8" asChild>
          <Link href="/">Zurück zur Startseite</Link>
        </Button>
      </div>
    </div>
  );
}
