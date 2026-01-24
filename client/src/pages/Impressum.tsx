import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Impressum() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <Link href="/" className="inline-flex items-center text-primary hover:underline mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Zurück zur Startseite
        </Link>
        
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-gray-900">Impressum</h1>
        
        <div className="prose prose-gray max-w-none">
          <h2 className="text-xl font-bold mt-8 mb-4">Angaben gemäß § 5 TMG</h2>
          <p>
            Augenblick Events<br />
            [Dein Vor- und Nachname]<br />
            [Deine Straße und Hausnummer]<br />
            [PLZ und Ort]
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">Kontakt</h2>
          <p>
            Telefon: [Deine Telefonnummer]<br />
            E-Mail: [Deine E-Mail-Adresse]
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">Umsatzsteuer-ID</h2>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
            [Deine USt-IdNr., falls vorhanden, sonst diesen Abschnitt löschen oder "Kleinunternehmerregelung..." einfügen]
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">Redaktionell verantwortlich</h2>
          <p>
            [Dein Vor- und Nachname]<br />
            [Deine Anschrift]
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">EU-Streitschlichtung</h2>
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
            <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://ec.europa.eu/consumers/odr/</a>.<br />
            Unsere E-Mail-Adresse finden Sie oben im Impressum.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </div>
      </div>
    </div>
  );
}
