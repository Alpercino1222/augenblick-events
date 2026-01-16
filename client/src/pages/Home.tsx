import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Camera, Check, Heart, Mail, MapPin, PartyPopper, Phone, Sparkles, Star } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Home() {
  const [formState, setFormState] = useState({ name: "", email: "", date: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Danke für Ihre Mietanfrage! Wir prüfen den Termin und melden uns.");
    setFormState({ name: "", email: "", date: "", message: "" });
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-3">
              <img src="/images/logo.png" alt="Augenblick Events Logo" className="h-10 w-auto invert brightness-0" />
              <span className="font-serif text-xl font-bold tracking-wide hidden sm:block">AUGENBLICK <span className="font-sans font-light text-sm ml-1 text-muted-foreground">events</span></span>
            </a>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wider">
            <a href="#features" className="hover:text-primary transition-colors">ERLEBNIS</a>
            <a href="#pricing" className="hover:text-primary transition-colors">PREISE</a>
            <a href="#contact" className="hover:text-primary transition-colors">KONTAKT</a>
            <Link href="/business" className="text-muted-foreground hover:text-white transition-colors border-l border-white/20 pl-8">B2B / KAUFEN</Link>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300" asChild>
            <a href="#contact">Termin prüfen</a>
          </Button>
        </div>
      </nav>

      {/* Hero Section B2C */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background z-10" />
          <img 
            src="/images/hero-mirror-real.png" 
            alt="Wedding Couple Mirror" 
            className="w-full h-full object-cover opacity-60 scale-105 "
          />
        </div>
        
        <div className="container mx-auto px-6 relative z-20 text-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto space-y-8"
          >
            <motion.div variants={fadeIn} className="inline-block px-4 py-1.5 border border-primary/30 rounded-full bg-primary/10 backdrop-blur-sm text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4">
              Das Highlight für Ihr Event
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-white drop-shadow-2xl">
              Unvergessliche <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-amber-200 to-primary ">Momente</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
              Mieten Sie unseren exklusiven Magic Mirror Fotospiegel für Hochzeiten, Geburtstage und Firmenfeiern. 
              Spaß garantiert.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all hover:scale-105" asChild>
                <a href="#contact">Jetzt Termin sichern</a>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full backdrop-blur-sm" asChild>
                <a href="#features">Mehr erfahren</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50"
        >
          <span className="text-[10px] tracking-widest uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0" />
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-background relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">Warum ein Fotospiegel?</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Mehr als nur Fotos. Der Magic Mirror ist interaktive Unterhaltung für Ihre Gäste.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="w-8 h-8 text-primary" />,
                title: "Emotionen pur",
                desc: "Fangen Sie die schönsten Lacher und spontansten Momente Ihrer Gäste ein."
              },
              {
                icon: <Sparkles className="w-8 h-8 text-primary" />,
                title: "Interaktiver Spaß",
                desc: "Der Spiegel spricht mit Ihren Gästen, macht Komplimente und animiert zum Posen."
              },
              {
                icon: <PartyPopper className="w-8 h-8 text-primary" />,
                title: "Sofort Teilen",
                desc: "Gäste können ihre Fotos direkt per QR-Code aufs Handy laden und teilen."
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-500 hover:bg-white/[0.07]"
              >
                <div className="mb-6 p-4 rounded-full bg-primary/10 w-fit group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-secondary/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col lg:flex-row items-stretch gap-0 lg:gap-12 bg-card border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
              
              <div className="w-full lg:w-1/2 min-h-[300px] lg:min-h-full relative">
                <img src="/images/hero-mirror-event.jpg" alt="Mirror Event" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-white max-w-[90%]">
                  <div className="font-serif text-2xl md:text-3xl font-bold mb-2 break-words hyphens-auto">Neueröffnungs-<br/>Angebot</div>
                  <p className="text-white/80">Sichern Sie sich jetzt unseren Startpreis!</p>
                </div>
              </div>

              <div className="w-full lg:w-1/2 p-8 md:p-10 lg:p-16 space-y-8">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-primary mb-2">Magic Mirror Miete</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-white">300€</span>
                    <span className="text-muted-foreground">/ Event</span>
                  </div>
                  <p className="text-sm text-primary mt-2 font-medium">Statt regulär 450€</p>
                </div>

                <div className="space-y-4">
                  {[
                    "Mietdauer für das gesamte Event",
                    "Auf- und Abbau inklusive",
                    "Digitale Bilder-Flatrate (QR-Code)",
                    "Accessoires & Requisiten Box",
                    "Persönliche Einweisung",
                    "Online-Galerie nach dem Event"
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-1 min-w-5 min-h-5 rounded-full bg-primary/20 flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>

                <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-6 rounded-xl" asChild>
                  <a href="#contact">Verfügbarkeit prüfen</a>
                </Button>
                
                <p className="text-xs text-center text-muted-foreground">
                  *Preis gilt für Selbstabholer oder im Umkreis von 20km um Osthofen.
                </p>
              </div>
            </div>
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
