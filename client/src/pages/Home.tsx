import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Camera, Check, Heart, Mail, MapPin, PartyPopper, Phone, Sparkles, Star, X, Printer, Share2 } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Home() {
  const [formState, setFormState] = useState({ name: "", email: "", date: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    console.log("Form submitted:", formState);
    alert("Danke für Ihre Anfrage! Wir melden uns in Kürze.");
    setFormState({ name: "", email: "", date: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/90 border-b border-white/5 h-10 flex items-center justify-center md:justify-end px-6">
        <Link href="/business" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-4 py-1 transition-all group">
          <span className="text-[10px] md:text-xs font-bold text-primary tracking-wider uppercase">Für Gewerbekunden: Fotospiegel kaufen</span>
          <ArrowRight className="w-3 h-3 text-primary group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="fixed top-10 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center">
            <img src="/images/logo-cropped.png" alt="Augenblick Events" className="h-7 md:h-12 w-auto" />
          </div>
          <div>
            <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 text-sm h-9 px-4" asChild>
              <a href="#contact">Termin prüfen</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-mirror-event.jpg" 
            alt="Magic Mirror Event" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium uppercase tracking-wider">Premium Fotospiegel Verleih</span>
              </div>
              
              <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-6">
                Unvergessliche <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-primary animate-gradient bg-300%">
                  Momente
                </span> einfangen.
              </h1>
              
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                Der Magic Mirror ist mehr als eine Fotobox – er ist das Highlight auf Ihrer Hochzeit, 
                Geburtstagsparty oder Firmenfeier. Interaktiv, elegant und voller Spaß.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 h-auto" asChild>
                  <a href="#pricing">
                    Angebot ansehen
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5 text-lg px-8 py-6 h-auto" asChild>
                  <a href="#features">Mehr erfahren</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-current rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Warum der Magic Mirror?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Vergessen Sie langweilige Fotoboxen. Unser Spiegel interagiert mit Ihren Gästen und sorgt für echte Lacher.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Camera className="w-8 h-8 text-primary" />,
                title: "Kristallklare Qualität",
                desc: "Professionelle DSLR-Kamera und Studio-Blitz sorgen für perfekte Ausleuchtung und gestochen scharfe Bilder."
              },
              {
                icon: <Printer className="w-8 h-8 text-primary" />,
                title: "Sofortdruck in Sekunden",
                desc: "Ihre Gäste halten die Erinnerung sofort in den Händen. Hochwertiger Thermosublimationsdruck in Laborqualität."
              },
              {
                icon: <Share2 className="w-8 h-8 text-primary" />,
                title: "Direkt aufs Handy",
                desc: "Neben dem Ausdruck können Gäste ihre Fotos sofort per QR-Code auf ihr Smartphone laden und teilen."
              }
            ].map((feature, i) => (
              <div key={i} className="bg-card border border-white/5 p-8 rounded-2xl hover:border-primary/30 transition-colors group">
                <div className="mb-6 p-4 bg-primary/10 rounded-2xl w-fit group-hover:bg-primary/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Unsere Pakete</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Transparent und fair. Wählen Sie das passende Paket für Ihr Event.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Digital Paket */}
            <div className="bg-card border border-white/10 rounded-[2rem] p-8 flex flex-col relative overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <h3 className="font-serif text-2xl font-bold text-white mb-2">Digital Spiegel</h3>
              <div className="text-4xl font-bold text-primary mb-6">249€</div>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Spiegel-Fotobooth</span>
                </li>
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Unbegrenzte digitale Fotos</span>
                </li>
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Online-Galerie & QR-Code</span>
                </li>
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>VIP Teppich & Pfosten</span>
                </li>
                <li className="flex items-start gap-3 text-white/60">
                  <X className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>Kein Fotodruck</span>
                </li>
              </ul>
              <Button className="w-full bg-white/10 hover:bg-white/20 text-white border-0" asChild>
                <a href="#contact">Paket wählen</a>
              </Button>
            </div>

            {/* Classic Paket */}
            <div className="bg-card border border-primary/50 rounded-[2rem] p-8 flex flex-col relative overflow-hidden shadow-[0_0_50px_-12px_rgba(var(--primary),0.3)] transform md:-translate-y-4">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-white to-primary" />
              <div className="absolute top-4 right-4 bg-primary text-black text-xs font-bold px-3 py-1 rounded-full">BELIEBT</div>
              <h3 className="font-serif text-2xl font-bold text-white mb-2">Classic Spiegel</h3>
              <div className="text-4xl font-bold text-primary mb-6">349€</div>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Alles aus Digital +</span>
                </li>
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="font-bold text-white">250 Fotoausdrucke</span>
                </li>
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Foto-Accessoires Box</span>
                </li>
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Individuelles Layout</span>
                </li>
              </ul>
              <Button className="w-full bg-primary hover:bg-primary/90 text-black font-bold" asChild>
                <a href="#contact">Paket wählen</a>
              </Button>
            </div>

            {/* Premium Paket */}
            <div className="bg-card border border-white/10 rounded-[2rem] p-8 flex flex-col relative overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <h3 className="font-serif text-2xl font-bold text-white mb-2">Premium Spiegel</h3>
              <div className="text-4xl font-bold text-primary mb-6">449€</div>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Alles aus Classic +</span>
                </li>
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="font-bold text-white">500 Fotoausdrucke</span>
                </li>
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Premium Requisiten</span>
                </li>
                <li className="flex items-start gap-3 text-white/80">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Komplettes Branding</span>
                </li>
              </ul>
              <Button className="w-full bg-white/10 hover:bg-white/20 text-white border-0" asChild>
                <a href="#contact">Paket wählen</a>
              </Button>
            </div>
          </div>

          <div className="mt-12 text-center text-white/60 text-sm">
            <p>Alle Preise inkl. Auf- und Abbau. Lieferung im Umkreis nach Absprache.</p>
            <p>Firmen- und Partnerpakete auf Anfrage.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-card border border-white/5 rounded-[2rem] overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-10 md:p-12 bg-primary/5">
                <h2 className="font-serif text-3xl font-bold mb-6">Termin anfragen</h2>
                <p className="text-muted-foreground mb-8">
                  Planen Sie Ihr Event mit uns. Wir antworten in der Regel innerhalb von 24 Stunden.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Telefon / WhatsApp</p>
                      <p className="font-medium">0176 64099301</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">E-Mail</p>
                      <p className="font-medium">info@augenblick-events.de</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Standort</p>
                      <p className="font-medium">67574 Osthofen (bei Worms)</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-10 md:p-12 bg-background">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Name</label>
                    <Input 
                      placeholder="Ihr Name" 
                      className="bg-secondary/50 border-white/10 focus:border-primary/50"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">E-Mail</label>
                    <Input 
                      type="email" 
                      placeholder="ihre@email.de" 
                      className="bg-secondary/50 border-white/10 focus:border-primary/50"
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Datum des Events</label>
                    <div className="relative">
                      <Input 
                        type="date" 
                        className="bg-secondary/50 border-white/10 focus:border-primary/50 pl-10"
                        value={formState.date}
                        onChange={(e) => setFormState({...formState, date: e.target.value})}
                        required
                      />
                      <Calendar className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Nachricht</label>
                    <Textarea 
                      placeholder="Art des Events, Location..." 
                      className="bg-secondary/50 border-white/10 focus:border-primary/50 min-h-[100px]"
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-6">
                    Anfrage senden
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-background text-center md:text-left">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <img src="/images/logo.png" alt="Logo" className="h-8 w-auto invert brightness-0 opacity-50" />
              <span className="font-serif font-bold text-muted-foreground">AUGENBLICK events</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground/60">
              <Link href="/business" className="hover:text-primary transition-colors">B2B / Verkauf</Link>
              <span>&copy; {new Date().getFullYear()} Augenblick Events</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
