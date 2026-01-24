import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function AGB() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <Link href="/" className="inline-flex items-center text-primary hover:underline mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Zurück zur Startseite
        </Link>
        
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-gray-900">Allgemeine Geschäftsbedingungen (AGB)</h1>
        
        <div className="prose prose-gray max-w-none">
          <h2 className="text-xl font-bold mt-8 mb-4">1. Geltungsbereich</h2>
          <p>
            Diese Allgemeinen Geschäftsbedingungen gelten für alle Verträge über die mietweise Überlassung von Fotoboxen/Fotospiegeln sowie für alle damit zusammenhängenden weiteren Leistungen und Lieferungen von Augenblick Events (Alper Koc) an Kunden.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">2. Vertragsschluss</h2>
          <p>
            Der Vertrag kommt durch die Annahme des Angebots des Kunden durch Augenblick Events zustande. Die Annahme erfolgt durch eine schriftliche Auftragsbestätigung (per E-Mail).
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">3. Leistungen und Pflichten</h2>
          <p>
            Augenblick Events stellt dem Mieter das gebuchte Fotobox-System inkl. Zubehör für den vereinbarten Zeitraum zur Verfügung. Der Auf- und Abbau erfolgt, sofern nicht anders vereinbart, durch Augenblick Events.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">4. Preise und Zahlungsbedingungen</h2>
          <p>
            Es gelten die im Vertrag vereinbarten Preise. Als Kleinunternehmer im Sinne von § 19 UStG wird keine Umsatzsteuer berechnet. Der Rechnungsbetrag ist, sofern nicht anders vereinbart, innerhalb von 7 Tagen nach Rechnungsstellung ohne Abzug zahlbar.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">5. Stornierung</h2>
          <p>
            Tritt der Mieter vom Vertrag zurück, können folgende Stornogebühren anfallen:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Bis 30 Tage vor Mietbeginn: kostenfrei</li>
            <li>Bis 14 Tage vor Mietbeginn: 50% des vereinbarten Preises</li>
            <li>Weniger als 14 Tage vor Mietbeginn: 80% des vereinbarten Preises</li>
          </ul>

          <h2 className="text-xl font-bold mt-8 mb-4">6. Haftung des Mieters</h2>
          <p>
            Der Mieter haftet für alle während der Mietdauer entstandenen Schäden am Mietobjekt (Fotospiegel, Drucker, Zubehör), die durch unsachgemäße Behandlung, Diebstahl oder Vandalismus durch ihn oder seine Gäste entstehen. Der Mieter ist verpflichtet, das Mietobjekt sorgsam zu behandeln.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">7. Technische Störungen</h2>
          <p>
            Bei technischen Störungen ist der Vermieter unverzüglich zu informieren. Für Ausfälle, die der Vermieter nicht zu vertreten hat (z.B. Stromausfall vor Ort), wird keine Haftung übernommen.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">8. Schlussbestimmungen</h2>
          <p>
            Es gilt das Recht der Bundesrepublik Deutschland. Gerichtsstand ist, soweit gesetzlich zulässig, der Sitz des Vermieters (Osthofen).
          </p>
        </div>
      </div>
    </div>
  );
}
