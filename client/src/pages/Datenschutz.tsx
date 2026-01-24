import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Datenschutz() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <Link href="/" className="inline-flex items-center text-primary hover:underline mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Zurück zur Startseite
        </Link>
        
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-gray-900">Datenschutzerklärung</h1>
        
        <div className="prose prose-gray max-w-none">
          <h2 className="text-xl font-bold mt-8 mb-4">1. Datenschutz auf einen Blick</h2>
          <h3 className="font-bold mt-4 mb-2">Allgemeine Hinweise</h3>
          <p>
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">2. Hosting</h2>
          <p>
            Wir hosten die Inhalte unserer Website bei folgendem Anbieter:<br />
            <strong>Vercel / Manus</strong><br />
            Anbieter ist die Vercel Inc., 340 S Lemon Ave #4133 Walnut, CA 91789, USA.<br />
            Wenn Sie unsere Website besuchen, erfasst Vercel verschiedene Logfiles inklusive Ihrer IP-Adressen.
            Details entnehmen Sie der Datenschutzerklärung von Vercel: <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://vercel.com/legal/privacy-policy</a>.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">3. Allgemeine Hinweise und Pflichtinformationen</h2>
          <h3 className="font-bold mt-4 mb-2">Datenschutz</h3>
          <p>
            Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
          </p>

          <h3 className="font-bold mt-4 mb-2">Hinweis zur verantwortlichen Stelle</h3>
          <p>
            Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:<br /><br />
            Augenblick Events<br />
            [Dein Vor- und Nachname]<br />
            [Deine Straße und Hausnummer]<br />
            [PLZ und Ort]<br /><br />
            Telefon: [Deine Telefonnummer]<br />
            E-Mail: [Deine E-Mail-Adresse]
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">4. Datenerfassung auf dieser Website</h2>
          <h3 className="font-bold mt-4 mb-2">Kontaktformular / E-Mail-Kontakt</h3>
          <p>
            Wenn Sie uns per Kontaktformular oder E-Mail Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">5. Analyse-Tools und Werbung</h2>
          <p>
            Diese Website nutzt derzeit keine Tracking- oder Analyse-Tools (wie Google Analytics). Es werden lediglich technisch notwendige Server-Log-Dateien erfasst.
          </p>
        </div>
      </div>
    </div>
  );
}
