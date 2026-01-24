import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin, Phone, Star, Camera, Printer, Box } from "lucide-react";
import { useState } from "react";

export default function Business() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Danke für Ihre B2B-Anfrage! Wir melden uns in Kürze.");
    setFormState({ name: "", email: "", message: "" });
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-3">
              <img src="/images/logo.png" alt="Augenblick Events Logo" className="h-10 w-auto" />
              <span className="font-serif text-xl font-bold tracking-wide hidden sm:block text-gray-900">AUGENBLICK <span className="font-sans font-light text-sm ml-1 text-gray-500">events</span></span>
            </a>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wider text-gray-600">
            <a href="/" className="hover:text-primary transition-colors">ZURÜCK ZUR VERMIETUNG</a>
            <a href="#products" className="hover:text-primary transition-colors">PRODUKTE</a>
            <a href="#contact" className="hover:text-primary transition-colors">KONTAKT</a>
          </div>
          <Button className="bg-primary text-white hover:bg-primary/90 transition-all duration-300" asChild>
            <a href="#contact">B2B Angebot</a>
          </Button>
        </div>
      </nav>

      {/* Hero Section B2B */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-20 bg-gray-50">
        <div className="container mx-auto px-6 relative z-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            
            {/* Text Content */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="lg:w-1/2 space-y-8 text-center lg:text-left"
            >
              <div className="inline-block px-4 py-1.5 border border-primary/30 rounded-full bg-primary/5 text-primary text-xs font-bold tracking-[0.2em] uppercase mb-2">
                Business Solutions
              </div>
              
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-gray-900">
                Starten Sie Ihr <br/>
                <span className="text-primary">Event-Business</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-light max-w-xl mx-auto lg:mx-0">
                Investieren Sie in den Magic Mirror Fotospiegel und profitieren Sie von der hohen Nachfrage im Event-Markt. 
                Komplettpaket für Ihren sofortigen Start.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Button size="lg" className="bg-primary text-white hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/20 transition-all hover:scale-105" asChild>
                  <a href="#products">Paket ansehen</a>
                </Button>
                <Button size="lg" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 text-lg px-8 py-6 rounded-full" asChild>
                  <a href="#contact">Beratung anfordern</a>
                </Button>
              </div>

              <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-sm font-medium text-gray-500">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-primary" /> Sofort verfügbar
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-primary" /> Deutscher Support
                </div>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10">
                <img 
                  src="/images/how-it-works-red-carpet.png" 
                  alt="Magic Mirror Fotospiegel mit rotem Teppich" 
                  className="w-full max-w-md mx-auto drop-shadow-2xl"
                />
                {/* Floating Badge */}
                <div className="absolute top-10 right-0 md:right-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce-slow">
                  <div className="text-center">
                    <span className="block text-xs text-gray-500 uppercase tracking-wider">Umsatz pro Event</span>
                    <span className="block text-2xl font-bold text-primary">300€ - 600€</span>
                  </div>
                </div>
              </div>
              {/* Background Blob */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/10 to-amber-100/20 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Product Diagram Section */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-gray-900">Technische Details</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hochwertige Verarbeitung und durchdachte Komponenten für den professionellen Einsatz.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            {/* Header Overlay to cover "PRODUCT DETAILS" */}
            <div className="absolute top-0 left-0 w-full h-24 bg-white z-10 flex items-center justify-center border-b border-gray-100">
               <h3 className="text-2xl font-bold text-primary tracking-widest uppercase">Produkt Details</h3>
            </div>

            <div className="relative">
              <img 
                src="/images/product-details-diagram.png" 
                alt="Magic Mirror Technische Zeichnung" 
                className="w-full h-auto"
              />

              {/* Overlays for German Translations - Positioned absolutely based on the image layout */}
              
              {/* Left Side Labels */}
              <div className="absolute top-[23%] left-[2%] bg-white/95 px-3 py-1 rounded shadow-sm border border-gray-200 text-sm font-bold text-gray-800">
                Kamera Box
              </div>
              <div className="absolute top-[48%] left-[2%] bg-white/95 px-3 py-1 rounded shadow-sm border border-gray-200 text-sm font-bold text-gray-800">
                LCD Touchscreen
              </div>
              <div className="absolute bottom-[22%] left-[5%] bg-white/95 px-3 py-1 rounded shadow-sm border border-gray-200 text-sm font-bold text-gray-800">
                Stativ
              </div>

              {/* Center Labels */}
              <div className="absolute top-[24%] left-[28%] bg-white/95 px-3 py-1 rounded shadow-sm border border-gray-200 text-sm font-bold text-gray-800">
                LED Beleuchtung
              </div>

              {/* Right Side Labels */}
              <div className="absolute top-[18%] right-[2%] max-w-[200px] bg-white/95 px-4 py-3 rounded-lg shadow-md border border-primary/20 text-sm">
                <p className="font-bold text-primary mb-1">Drucker-Integration</p>
                <p className="text-gray-600 text-xs leading-tight">
                  Unterstützt Einbau im Gehäuse:<br/>
                  CITIZEN CX-02 / DNP DS620
                </p>
              </div>

              <div className="absolute top-[38%] right-[2%] bg-white/95 px-3 py-1 rounded shadow-sm border border-gray-200 text-sm font-bold text-gray-800">
                Metall Gehäuse
              </div>
              <div className="absolute top-[47%] right-[2%] bg-white/95 px-3 py-1 rounded shadow-sm border border-gray-200 text-sm font-bold text-gray-800">
                Lüfter
              </div>
              <div className="absolute top-[56%] right-[2%] bg-white/95 px-3 py-1 rounded shadow-sm border border-gray-200 text-sm font-bold text-gray-800">
                Anschlüsse
              </div>
              <div className="absolute bottom-[22%] right-[15%] bg-white/95 px-3 py-1 rounded shadow-sm border border-gray-200 text-sm font-bold text-gray-800">
                Stativ
              </div>

            </div>
          </div>

          {/* Magic Mirror Stand Section */}
          <div className="mt-32">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-gray-900">Magic Mirror Stand</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Das elegante Standmodell für maximale Aufmerksamkeit.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Front View */}
              <div className="bg-white rounded-3xl p-4 shadow-xl border border-gray-100">
                <img 
                  src="/images/magic-mirror-stand-front.png" 
                  alt="Magic Mirror Stand Vorderseite" 
                  className="w-full h-auto rounded-2xl"
                />
              </div>

              {/* Back View with Overlays */}
              <div className="relative bg-black rounded-3xl overflow-hidden shadow-xl border border-gray-800">
                {/* Header Overlay to cover "PRODUCT DETAILS" */}
                <div className="absolute top-0 left-0 w-full h-[15%] bg-black z-10 flex items-center justify-center border-b border-gray-800">
                   <h3 className="text-3xl font-bold text-white tracking-widest uppercase">Produktdetails</h3>
                </div>

                <img 
                  src="/images/magic-mirror-stand-back.png" 
                  alt="Magic Mirror Stand Rückseite Technik" 
                  className="w-full h-auto opacity-90"
                />

                {/* Overlays for German Translations - Dark Mode Style */}
                
                {/* Camera Box */}
                <div className="absolute top-[28%] right-[5%] bg-gray-900/90 px-3 py-1 rounded border border-gray-700 text-sm font-bold text-white shadow-lg backdrop-blur-sm">
                  Kamera Gehäuse
                </div>

                {/* Cooling Fan */}
                <div className="absolute top-[48%] right-[5%] bg-gray-900/90 px-3 py-1 rounded border border-gray-700 text-sm font-bold text-white shadow-lg backdrop-blur-sm">
                  Lüfter
                </div>

                {/* Angle Adjustable */}
                <div className="absolute top-[60%] right-[5%] bg-gray-900/90 px-3 py-1 rounded border border-gray-700 text-sm font-bold text-white shadow-lg backdrop-blur-sm">
                  Neigung verstellbar
                </div>

                {/* PC Operate System */}
                <div className="absolute top-[72%] right-[5%] bg-gray-900/90 px-3 py-1 rounded border border-gray-700 text-sm font-bold text-white shadow-lg backdrop-blur-sm">
                  PC System
                </div>

                {/* Printer Holder */}
                <div className="absolute bottom-[18%] right-[5%] bg-gray-900/90 px-3 py-1 rounded border border-gray-700 text-sm font-bold text-white shadow-lg backdrop-blur-sm">
                  Druckerfach
                </div>

                {/* Universal Wheel */}
                <div className="absolute bottom-[5%] right-[15%] bg-gray-900/90 px-3 py-1 rounded border border-gray-700 text-sm font-bold text-white shadow-lg backdrop-blur-sm">
                  Rollen
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Section */}
      <section id="products" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-gray-900">Das Komplettpaket</h2>
            <p className="text-xl text-gray-600">
              Alles was Sie brauchen, um sofort loszulegen. Keine versteckten Kosten.
              Ideal für Vermietung oder Weiterverkauf.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Column: Main Package */}
            <div className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Box className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Im Lieferumfang enthalten</h3>
              </div>
              
              <ul className="space-y-4">
                {[
                  "Fotospiegel (großes Touch Display)",
                  "Stabiles Transport Case mit Rollen",
                  "Integrierte LED Beleuchtung (Square LED, dimmbar & verstellbar)",
                  "Leistungsstarker Mini PC (i5, 8GB RAM, SSD)",
                  "Vollversion Fotobooth Software",
                  "Roter Teppich",
                  "Fotoaccessoires (Schilder, Brillen etc.)",
                  "Kostenloser Versand"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-primary">3.000€</span>
                  <span className="text-gray-500 font-medium">netto</span>
                </div>
                <p className="text-sm text-gray-400 mt-1">ohne Kamera & Drucker</p>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-2">Vorteile:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Moderne Optik
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Sofort einsatzbereit
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Hohe Nachfrage
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Persönlicher Support
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Optional Add-ons */}
            <div className="space-y-8">
              {/* Camera Option */}
              <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <Camera className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Empfohlene Kamera (optional)</h3>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-gray-900">Canon EOS 2000D inkl. Objektiv</p>
                  <p className="text-gray-600 text-sm">
                    Sehr bewährte Kamera für Fotospiegel und Fotoboxen. Liefert gestochen scharfe Bilder bei allen Lichtverhältnissen.
                  </p>
                  <p className="text-primary text-sm font-medium mt-2">Auf Wunsch direkt mit erhältlich</p>
                </div>
              </div>

              {/* Printer Option */}
              <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                    <Printer className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Empfohlener Fotodrucker (optional)</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-gray-900">HiTi P525L</p>
                    <p className="text-gray-600 text-sm">Sehr beliebt für Fotospiegel & Events. Zuverlässig und kompakt.</p>
                  </div>
                  <div className="pt-2 border-t border-gray-100">
                    <p className="font-semibold text-gray-900">Alternativ: DNP DS620</p>
                    <p className="text-gray-600 text-sm">Profi Drucker mit höherer Geschwindigkeit für große Events.</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                <p className="text-center text-gray-700 font-medium">
                  Der Fotospiegel kann ohne Kamera & Drucker oder als erweitertes Set erworben werden – ganz nach Ihrem Bedarf.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-[2rem] overflow-hidden shadow-xl border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-10 md:p-12 bg-gray-900 text-white">
                <h2 className="font-serif text-3xl font-bold mb-6">B2B Kontakt</h2>
                <p className="text-gray-300 mb-8">
                  Sie möchten einen Fotospiegel kaufen? Wir beraten Sie gerne persönlich und erstellen Ihnen ein individuelles Angebot.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Telefon</p>
                      <p className="font-medium">0176 64099301</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">E-Mail</p>
                      <p className="font-medium">info@augenblick-events.de</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Standort</p>
                      <p className="font-medium">67574 Osthofen (bei Worms)</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-10 md:p-12 bg-white">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block text-gray-700">Firma / Name</label>
                    <Input 
                      placeholder="Ihr Name" 
                      className="bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block text-gray-700">E-Mail</label>
                    <Input 
                      type="email" 
                      placeholder="ihre@email.de" 
                      className="bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary"
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block text-gray-700">Nachricht</label>
                    <Textarea 
                      placeholder="Ich interessiere mich für den Fotospiegel..." 
                      className="bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary min-h-[120px]"
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-white hover:bg-primary/90 font-bold py-6">
                    Anfrage senden
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
