import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Check, Mail, MapPin, Phone, Printer, Sparkles, Star } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Home() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    alert("Danke für Ihre Nachricht! Wir melden uns in Kürze.");
    setFormState({ name: "", email: "", message: "" });
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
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
            <img src="/images/logo.png" alt="Augenblick Events Logo" className="h-10 w-auto invert brightness-0" />
            <span className="font-serif text-xl font-bold tracking-wide hidden sm:block">AUGENBLICK <span className="font-sans font-light text-sm ml-1 text-muted-foreground">events</span></span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wider">
            <a href="#features" className="hover:text-primary transition-colors">FEATURES</a>
            <a href="#products" className="hover:text-primary transition-colors">PRODUKTE</a>
            <a href="#contact" className="hover:text-primary transition-colors">KONTAKT</a>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300" asChild>
            <a href="#contact">Angebot anfragen</a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background z-10" />
          <img 
            src="/images/hero-mirror-event.jpg" 
            alt="Luxury Event Mirror Booth" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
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
              Premium Event Equipment
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-white drop-shadow-2xl">
              Der perfekte <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-amber-200 to-primary animate-shimmer bg-[length:200%_auto]">Augenblick</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
              Verleihen Sie Ihrem Event Glanz mit unserem exklusiven Magic Mirror Fotospiegel. 
              Modernste Technik trifft auf zeitlose Eleganz.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all hover:scale-105" asChild>
                <a href="#products">Jetzt kaufen</a>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full backdrop-blur-sm" asChild>
                <a href="#contact">Mieten anfragen</a>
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
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">Warum Augenblick Events?</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Wir bieten nicht nur eine Fotobox, sondern ein Erlebnis. Unser Magic Mirror ist das Highlight auf jeder Veranstaltung.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Sparkles className="w-8 h-8 text-primary" />,
                title: "Magic Mirror Technologie",
                desc: "Interaktiver 70-Zoll Spiegel mit Touchscreen, Animationen und RGB-LED Rahmen für den ultimativen Wow-Effekt."
              },
              {
                icon: <Camera className="w-8 h-8 text-primary" />,
                title: "DSLR Qualität",
                desc: "Gestochen scharfe Bilder dank integrierter Canon DSLR Kamera und professionellem Studio-Blitz."
              },
              {
                icon: <Printer className="w-8 h-8 text-primary" />,
                title: "Sofortdruck & Sharing",
                desc: "Drucken Sie Erinnerungen in Sekunden oder teilen Sie sie direkt per QR-Code auf Ihr Smartphone."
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

      {/* Product Showcase */}
      <section id="products" className="py-24 bg-secondary/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
                <img src="/images/mirror-product-shot.jpg" alt="Magic Mirror Product" className="w-full h-auto" />
                
                {/* Floating Badge */}
                <div className="absolute top-6 right-6 bg-primary text-primary-foreground px-4 py-2 rounded-full font-bold shadow-lg backdrop-blur-md bg-opacity-90">
                  Bestseller
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-primary/20 rounded-full animate-spin-slow" />
              <div className="absolute -top-10 -right-10 w-60 h-60 border border-primary/10 rounded-full animate-reverse-spin" />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 space-y-8"
            >
              <div>
                <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Magic Mirror <br/><span className="text-primary">Komplettpaket</span></h2>
                <p className="text-xl text-muted-foreground font-light">
                  Starten Sie Ihr eigenes Business oder rüsten Sie Ihr Event-Portfolio auf.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "70-Zoll Magic Mirror Gehäuse (Flightcase integriert)",
                  "43-Zoll 4K Touchscreen Display",
                  "Leistungsstarker Mini PC (i5, 16GB RAM, 512GB SSD)",
                  "Canon 2000D DSLR Kamera inklusive",
                  "Hiti P525L Profi-Thermosublimationsdrucker",
                  "Umfangreiches Zubehör: Roter Teppich, Goldene Personenleitsysteme",
                  "DSLRBooth Software Lizenz inklusive"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 min-w-5 min-h-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-white/10">
                <div className="flex items-end gap-4 mb-6">
                  <span className="text-4xl font-bold text-primary">€5.490</span>
                  <span className="text-muted-foreground mb-1">zzgl. MwSt.</span>
                </div>
                <Button size="lg" className="w-full sm:w-auto bg-white text-black hover:bg-white/90 font-bold px-8 py-6 rounded-full" asChild>
                  <a href="#contact">Jetzt bestellen <ArrowRight className="ml-2 w-4 h-4" /></a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery / Emotion Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden group"
            >
              <img src="/images/wedding-couple-mirror.jpg" alt="Wedding Couple" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white mb-2">Unvergessliche Hochzeiten</h3>
                  <p className="text-white/80">Der Magnet für Gäste auf jeder Feier.</p>
                </div>
              </div>
            </motion.div>
            
            <div className="flex flex-col gap-4 md:gap-8">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative h-[200px] md:h-[280px] rounded-3xl overflow-hidden group"
              >
                <img src="/images/printer-setup.jpg" alt="Printer Setup" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <span className="font-serif text-xl font-bold text-white border border-white/30 px-6 py-2 rounded-full backdrop-blur-sm">High-Speed Druck</span>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="relative h-[200px] md:h-[290px] bg-primary/10 rounded-3xl flex items-center justify-center p-8 text-center border border-primary/20"
              >
                <div>
                  <Star className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-serif text-2xl font-bold mb-2">Premium Service</h3>
                  <p className="text-muted-foreground">Lieferung, Aufbau & Einweisung inklusive.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-secondary/20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-card border border-white/5 rounded-[2rem] overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-10 md:p-12 bg-primary/5">
                <h2 className="font-serif text-3xl font-bold mb-6">Kontaktieren Sie uns</h2>
                <p className="text-muted-foreground mb-8">
                  Interessiert am Kauf oder der Miete? Schreiben Sie uns oder rufen Sie direkt an.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Telefon</p>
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
                    <label className="text-sm font-medium mb-2 block">Nachricht</label>
                    <Textarea 
                      placeholder="Ich interessiere mich für..." 
                      className="bg-secondary/50 border-white/10 focus:border-primary/50 min-h-[120px]"
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-6">
                    Nachricht senden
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
            <div className="text-sm text-muted-foreground/60">
              &copy; {new Date().getFullYear()} Augenblick Events. Alle Rechte vorbehalten.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
