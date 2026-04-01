import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Camera, Check, Heart, Mail, MapPin, PartyPopper, Phone, Sparkles, Star, X, Printer, Share2, Image as ImageIcon, Zap } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useLocation } from "wouter";
import { Link } from "wouter";
import Testimonials from "@/components/Testimonials";
import CookieBanner from "@/components/CookieBanner";


export default function Home() {
  const [, navigate] = useLocation();
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", street: "", zip: "", city: "", eventType: "", eventTypeOther: "", date: "", message: "", package: "" });

  const submitInquiry = trpc.inquiry.submit.useMutation({
    onSuccess: () => {
      navigate("/danke");
    },
    onError: () => {
      toast.error("Fehler beim Senden. Bitte versuche es erneut.");
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Save to database via tRPC
    submitInquiry.mutate({
      contactName: formState.name,
      contactEmail: formState.email,
      contactPhone: formState.phone || undefined,
      contactStreet: formState.street || undefined,
      contactZip: formState.zip || undefined,
      contactCity: formState.city || undefined,
      eventType: formState.eventType === "Andere" ? (formState.eventTypeOther || "Andere") : (formState.eventType || undefined),
      eventDate: formState.date || undefined,
      message: formState.message || undefined,
      packageSelected: formState.package || undefined,
      source: "website",
    });

    // 2. Also send email directly via FormSubmit from the browser (reliable delivery)
    try {
      await fetch("https://formsubmit.co/ajax/info@augenblick-events.de", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          telefon: formState.phone || "Nicht angegeben",
          adresse: [formState.street, formState.zip, formState.city].filter(Boolean).join(", ") || "Nicht angegeben",
          art_des_events: formState.eventType === "Andere" ? (formState.eventTypeOther || "Andere") : (formState.eventType || "Nicht angegeben"),
          datum: formState.date || "Nicht angegeben",
          paket: formState.package || "Kein Paket gewählt",
          nachricht: formState.message || "Keine Nachricht",
          _subject: `Neue Anfrage von ${formState.name}${formState.package ? ` – ${formState.package}` : ""}`,
          _template: "table",
          _captcha: "false",
        }),
      });
    } catch (err) {
      // Email send failure is non-critical, DB save still works
      console.warn("[FormSubmit] Client-side email failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4 md:px-6 py-3 flex justify-between items-center">
          <div className="flex items-center">
            {/* Logo - using dark version or filter for light bg if needed, assuming current logo works on light or needs filter */}
            <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663234853310/VNEAZQM38qzAD6TzimHaYW/logo-cropped_165e020d.png" alt="Augenblick Events" className="h-8 md:h-10 w-auto filter brightness-0" /> 
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            {/* Desktop Link */}
            <Link href="/business" className="hidden md:block text-sm font-medium text-gray-600 hover:text-primary transition-colors">
              Für Gewerbekunden
            </Link>
            {/* Mobile Link (Icon + Text) */}
            <Link href="/business" className="md:hidden flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-primary transition-colors bg-gray-100 px-3 py-2 rounded-full">
              <span className="uppercase tracking-wide">B2B / Kauf</span>
            </Link>
            
            <Button className="bg-primary text-white hover:bg-primary/90 text-xs md:text-sm h-9 px-4 rounded-full font-semibold shadow-lg shadow-primary/20" asChild>
              <a href="#pricing">Angebot</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Clean & Bright */}
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-32 overflow-hidden bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
            {/* Image Column - First on Mobile, Second on Desktop */}
            <div className="flex-1 relative w-full max-w-lg md:max-w-none md:order-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative z-10"
              >
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-gray-200 aspect-[4/5] md:aspect-square">
                  <img 
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663234853310/VNEAZQM38qzAD6TzimHaYW/hero-mirror_9e7555c8.png" 
                    alt="Magic Mirror auf Hochzeit" 
                    className="w-full h-full object-cover"
                  />
                  {/* Floating Badge */}
                  <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-lg max-w-[200px]">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">Premium Fotospiegel</p>
                        <p className="text-xs text-gray-500">Für dein Event</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -z-10" />
            </div>

            {/* Text Column - Second on Mobile, First on Desktop */}
            <div className="flex-1 text-center md:text-left z-10 md:order-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-primary mb-6 shadow-sm">
                  <Star className="w-3 h-3 fill-current" />
                  <span className="text-xs font-bold uppercase tracking-wider">Premium Fotospiegel Verleih</span>
                </div>
                
                <h1 className="font-serif text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  Fotospiegel & Fotobox mieten für <span className="text-primary">Hochzeiten, Partys und Events</span>
                  <br />
                  <span className="text-2xl md:text-4xl text-gray-600 font-normal mt-2 block">
                    im Raum Frankenthal, Ludwigshafen, Worms & Alzey
                  </span>
                </h1>
                
                <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
                  Du möchtest einen modernen Fotospiegel oder eine Fotobox für dein Event mieten?
                  Mit <strong>Augenblick Events</strong> wird jede Feier zu einem echten Highlight. Unser hochwertiger <strong>Magic Mirror Fotospiegel</strong> sorgt für Spaß, hochwertige Erinnerungsfotos und sofortige Ausdrucke – perfekt für Hochzeiten, Geburtstage, Firmenfeiern und private Events im Raum <strong>Alzey, Worms, Osthofen und Umgebung</strong>.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Button size="lg" className="bg-primary text-white hover:bg-primary/90 text-base px-8 py-6 h-auto rounded-full shadow-xl shadow-primary/20 transition-transform hover:-translate-y-1" asChild>
                    <a href="#pricing">
                      Jetzt Termin prüfen
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="bg-white border-gray-200 text-gray-700 hover:bg-gray-50 text-base px-8 py-6 h-auto rounded-full" asChild>
                    <a href="#features">So funktioniert's</a>
                  </Button>
                </div>

                <div className="mt-10 flex items-center justify-center md:justify-start gap-4 text-sm text-gray-500">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="font-bold text-gray-900">Jetzt Termine für 2026 sichern</span>
                    <span className="text-xs text-gray-500">Beliebte Daten sind schnell weg!</span>
                  </div>
                </div>
              </motion.div>
            </div>


          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-8">
                  <img 
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663234853310/VNEAZQM38qzAD6TzimHaYW/gallery-white-flowers_43fcdf08.jpg" 
                    alt="Gäste vor Blumenwand" 
                    className="rounded-2xl shadow-lg w-full h-64 object-cover hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <Sparkles className="w-8 h-8 text-primary mb-3" />
                    <h3 className="font-bold text-gray-900 mb-1">Top Qualität</h3>
                    <p className="text-sm text-gray-500">Gestochen scharfe Bilder dank DSLR-Kamera.</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                    <PartyPopper className="w-8 h-8 text-primary mb-3" />
                    <h3 className="font-bold text-gray-900 mb-1">Spaß-Garantie</h3>
                    <p className="text-sm text-gray-600">Lustige Requisiten sorgen für beste Stimmung.</p>
                  </div>
                  <img 
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663234853310/VNEAZQM38qzAD6TzimHaYW/gallery-pink-flowers_a6d5f2a3.jpg" 
                    alt="Party Gäste mit Requisiten" 
                    className="rounded-2xl shadow-lg w-full h-64 object-cover hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                So sehen deine <span className="text-primary">Erinnerungen</span> aus
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Egal ob Hochzeit, Geburtstag oder Firmenfeier – unsere Fotobox sorgt für strahlende Gesichter. 
                Die Gäste können sich mit unseren hochwertigen Requisiten verkleiden und die Bilder sofort ausdrucken.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-gray-700">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Hochauflösende Bilder (DSLR-Qualität)</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Große Auswahl an lustigen Requisiten</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Individuelles Layout für deine Ausdrucke</span>
                </li>
              </ul>
              <Button size="lg" className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-8" asChild>
                <a href="#contact">Jetzt anfragen</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section id="how-it-works" className="py-12 md:py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-[2.5rem] transform rotate-3 scale-105" />
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663234853310/VNEAZQM38qzAD6TzimHaYW/how-it-works-red-carpet_ac0ea043.png" 
                alt="Fotospiegel mit rotem Teppich" 
                className="relative rounded-[2.5rem] shadow-2xl w-full max-w-md mx-auto transform -rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                In 4 Schritten zum <span className="text-primary">perfekten Foto</span>
              </h2>
              <p className="text-gray-600 text-lg mb-12">
                Unsere Fotobox ist kinderleicht zu bedienen. Deine Gäste werden es lieben – versprochen!
              </p>
              
              <div className="space-y-12">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl shrink-0 shadow-lg shadow-primary/30">
                    1
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900 mb-2">Touchscreen berühren</h3>
                    <p className="text-gray-600">
                      Ein Fingertipp auf den Spiegel genügt. Bunte Animationen führen deine Gäste durch den Prozess.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center font-bold text-xl shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900 mb-2">Posen & Lachen</h3>
                    <p className="text-gray-600">
                      Schnapp dir eine Requisite und wirf dich in Pose. Der Spiegel macht mehrere Fotos hintereinander.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center font-bold text-xl shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900 mb-2">Sofortdruck entnehmen</h3>
                    <p className="text-gray-600">
                      In wenigen Sekunden hältst du dein Erinnerungsfoto in Laborqualität in den Händen.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center font-bold text-xl shrink-0">
                    4
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900 mb-2">Digital aufs Handy</h3>
                    <p className="text-gray-600">
                      Scanne einfach den QR-Code am Spiegel und speichere deine Bilder sofort digital auf deinem Smartphone.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Software Templates Section */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                Individuelle <span className="text-primary">Fotovorlagen</span>
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Deine Gäste können direkt am Spiegel ihr Lieblings-Design auswählen. Ob Hochzeit, Geburtstag oder Party – wir haben für jeden Anlass den passenden Rahmen.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Stilvoll auswählen per Touchscreen",
                  "Entspannt fotografieren mit Countdown",
                  "Erinnerungen sofort in der Hand halten"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Check className="w-4 h-4" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <Button className="bg-primary text-white hover:bg-primary/90 rounded-xl h-12 px-8" asChild>
                <a href="#contact">Jetzt Design sichern</a>
              </Button>
            </div>
            
            <div className="order-1 lg:order-2 relative">
              <div className="absolute inset-0 bg-gradient-to-bl from-primary/10 to-transparent rounded-[2.5rem] transform -rotate-3 scale-105" />
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663234853310/VNEAZQM38qzAD6TzimHaYW/fotovorlagen-templates_449db433.png" 
                alt="Auswahl an Fotovorlagen auf dem Tablet" 
                className="relative rounded-[2.5rem] shadow-2xl w-full transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features / USP Section - Clean Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-gray-900">Warum Augenblick Events?</h2>
            <p className="text-gray-600 text-lg">
              Dein zuverlässiger Partner für Fotospiegel-Verleih in Rheinhessen. Wir machen es dir einfach. Keine versteckten Kosten, kein Stress.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: "Premium Optik",
                desc: "Unser Magic Mirror ist ein echter Hingucker. Eleganter Goldrahmen, roter Teppich und goldene Kordeln inklusive."
              },
              {
                icon: <Printer className="w-6 h-6" />,
                title: "500 Ausdrucke",
                desc: "Bis zu 500 Ausdrucke inklusive! Das reicht locker für die ganze Nacht. Jeder Gast bekommt sein Erinnerungsfoto sofort."
              },
              {
                icon: <Share2 className="w-6 h-6" />,
                title: "Sofort aufs Handy",
                desc: "Neben dem Ausdruck gibt es die Bilder sofort per QR-Code aufs Smartphone. Perfekt für Instagram & Co."
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Alles Inklusive",
                desc: "Auf- und Abbau, Einweisung und technische Betreuung sind im Preis enthalten. Keine versteckten Kosten."
              },
              {
                icon: <ImageIcon className="w-6 h-6" />,
                title: "Requisiten Box",
                desc: "Eine riesige Box voller lustiger Brillen, Hüte und Schilder sorgt für die witzigsten Schnappschüsse."
              },
              {
                icon: <Heart className="w-6 h-6" />,
                title: "Online Galerie",
                desc: "Nach dem Event bekommst du alle Bilder (auch die nicht gedruckten) in einer passwortgeschützten Online-Galerie."
              }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 rotate-3 hover:rotate-6 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section - Modern Cards */}
      <section id="pricing" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-gray-900">Einfache Paketpreise</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Wähle das Paket, das zu deinem Event passt. Transparent und fair.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto items-start">
            {/* Digital Paket */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow relative">
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">Digital</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-primary">249€</span>
                <span className="text-gray-400">/ Event</span>
              </div>
              <p className="text-sm text-gray-500 mb-8 pb-8 border-b border-gray-100">
                Perfekt für kleine Partys und Digital Natives. Ohne Drucker.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span>Magic Mirror Fotobox</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span>Unbegrenzte digitale Fotos</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span>Online-Galerie & QR-Code</span>
                </li>
                <li className="flex items-start gap-3 text-gray-400 line-through decoration-gray-300">
                  <X className="w-5 h-5 shrink-0" />
                  <span>Kein Sofortdruck</span>
                </li>
              </ul>
              <Button className="w-full bg-gray-900 text-white hover:bg-gray-800 rounded-xl h-12" onClick={() => { setFormState(f => ({ ...f, package: 'Digital (249€)' })); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                Anfragen
              </Button>
            </div>

            {/* Classic Paket - Highlighted */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-primary/10 relative transform md:-translate-y-4 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-lg">
                Am Beliebtesten
              </div>
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">Classic</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-primary">349€</span>
                <span className="text-gray-400">/ Event</span>
              </div>
              <p className="text-sm text-gray-500 mb-8 pb-8 border-b border-gray-100">
                Der Klassiker für Hochzeiten. Mit Sofortdruck für das Gästebuch.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-bold">Alles aus Digital</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-bold">250 Ausdrucke inklusive</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span>Requisiten-Box inklusive</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span>Individuelles Druck-Layout</span>
                </li>
              </ul>
              <Button className="w-full bg-primary text-white hover:bg-primary/90 rounded-xl h-12 shadow-lg shadow-primary/20" onClick={() => { setFormState(f => ({ ...f, package: 'Classic (349€)' })); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                Termin sichern
              </Button>
            </div>

            {/* Premium Paket */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow relative">
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">Premium</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-primary">449€</span>
                <span className="text-gray-400">/ Event</span>
              </div>
              <p className="text-sm text-gray-500 mb-8 pb-8 border-b border-gray-100">
                Das Rundum-Sorglos-Paket für große Feiern. Drucken ohne Ende.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-bold">Alles aus Classic</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-bold text-primary">500 Ausdrucke inklusive</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span>VIP Teppich & Kordeln</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span>USB-Stick mit allen Bildern</span>
                </li>
              </ul>
              <Button className="w-full bg-gray-900 text-white hover:bg-gray-800 rounded-xl h-12" onClick={() => { setFormState(f => ({ ...f, package: 'Premium (449€)' })); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                Anfragen
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Contact Section - Simple & Clean */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto bg-secondary/30 rounded-[2.5rem] p-8 md:p-12 overflow-hidden relative">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10 text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-gray-900">Verfügbarkeit prüfen</h2>
              <p className="text-gray-600">
                Sende uns eine unverbindliche Anfrage. Wir antworten meist innerhalb von 24 Stunden.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="relative z-10 max-w-xl mx-auto space-y-6">
              {formState.package && (
                <div className="flex items-center justify-between bg-primary/10 border border-primary/20 rounded-xl px-4 py-3">
                  <div>
                    <p className="text-xs text-primary font-medium uppercase tracking-wider">Gewähltes Paket</p>
                    <p className="text-gray-900 font-bold">{formState.package}</p>
                  </div>
                  <button type="button" onClick={() => setFormState(f => ({ ...f, package: '' }))} className="text-gray-400 hover:text-gray-600">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">Dein Name *</label>
                  <Input 
                    id="name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Max Mustermann" 
                    className="bg-white border-gray-200 focus:border-primary focus:ring-primary/20 h-12 rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="date" className="text-sm font-medium text-gray-700">Datum des Events</label>
                  <Input 
                    id="date"
                    type="date"
                    value={formState.date}
                    onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                    className="bg-white border-gray-200 focus:border-primary focus:ring-primary/20 h-12 rounded-xl"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">Deine E-Mail *</label>
                <Input 
                  id="email"
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="max@beispiel.de" 
                  className="bg-white border-gray-200 focus:border-primary focus:ring-primary/20 h-12 rounded-xl"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-gray-700">Telefon (Optional)</label>
                <Input 
                  id="phone"
                  type="tel"
                  value={formState.phone}
                  onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  placeholder="0176 12345678" 
                  className="bg-white border-gray-200 focus:border-primary focus:ring-primary/20 h-12 rounded-xl"
                />
              </div>

              {/* Art des Events */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Art des Events</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Hochzeit", "Geburtstag", "Firmenfeier", "Andere"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormState({ ...formState, eventType: type, eventTypeOther: type !== "Andere" ? "" : formState.eventTypeOther })}
                      className={`h-11 rounded-xl border text-sm font-medium transition-all ${
                        formState.eventType === type
                          ? "bg-primary text-white border-primary shadow-md"
                          : "bg-white text-gray-700 border-gray-200 hover:border-primary/50"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                {formState.eventType === "Andere" && (
                  <Input
                    type="text"
                    value={formState.eventTypeOther}
                    onChange={(e) => setFormState({ ...formState, eventTypeOther: e.target.value })}
                    placeholder="Bitte beschreiben..."
                    className="bg-white border-gray-200 focus:border-primary focus:ring-primary/20 h-12 rounded-xl mt-2"
                  />
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="street" className="text-sm font-medium text-gray-700">Straße & Hausnummer *</label>
                <Input 
                  id="street"
                  type="text"
                  value={formState.street}
                  onChange={(e) => setFormState({ ...formState, street: e.target.value })}
                  placeholder="Musterstraße 12" 
                  className="bg-white border-gray-200 focus:border-primary focus:ring-primary/20 h-12 rounded-xl"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label htmlFor="zip" className="text-sm font-medium text-gray-700">PLZ *</label>
                  <Input 
                    id="zip"
                    type="text"
                    value={formState.zip}
                    onChange={(e) => setFormState({ ...formState, zip: e.target.value })}
                    placeholder="67547" 
                    className="bg-white border-gray-200 focus:border-primary focus:ring-primary/20 h-12 rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="city" className="text-sm font-medium text-gray-700">Ort *</label>
                  <Input 
                    id="city"
                    type="text"
                    value={formState.city}
                    onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                    placeholder="Worms" 
                    className="bg-white border-gray-200 focus:border-primary focus:ring-primary/20 h-12 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">Deine Nachricht (Optional)</label>
                <Textarea 
                  id="message"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Erzähl uns kurz von deinem Event..." 
                  className="bg-white border-gray-200 focus:border-primary focus:ring-primary/20 min-h-[120px] rounded-xl resize-none"
                />
              </div>

              <Button type="submit" size="lg" disabled={submitInquiry.isPending} className="w-full bg-primary text-white hover:bg-primary/90 h-14 text-lg rounded-xl shadow-lg shadow-primary/20">
                {submitInquiry.isPending ? "Wird gesendet..." : "Verfügbarkeit prüfen"}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section - SEO optimiert */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-gray-900 text-center">
              Häufige Fragen zum Fotospiegel & Fotobox mieten
            </h2>
            <p className="text-gray-600 text-center mb-12">Alles was du wissen musst – rund um unseren Fotospiegel- und Fotobox-Verleih in Frankenthal, Ludwigshafen, Worms und Alzey.</p>
            <div className="space-y-4">
              {[
                {
                  q: "Wie weit liefert Augenblick Events den Fotospiegel?",
                  a: "Wir liefern unseren Magic Mirror Fotospiegel und unsere Fotobox in den gesamten Raum Rheinhessen – inklusive Worms, Alzey, Osthofen, Mainz, Bingen, Bad Kreuznach, Oppenheim, Nierstein und Umgebung. Für weitere Entfernungen spreche uns einfach an."
                },
                {
                  q: "Was ist im Preis für den Fotospiegel-Verleih enthalten?",
                  a: "Im Preis enthalten sind: Lieferung, Auf- und Abbau, technische Betreuung während des Events, Requisiten-Box, individuelle Drucklayouts sowie die Online-Galerie mit allen Fotos. Keine versteckten Kosten."
                },
                {
                  q: "Wie lange im Voraus muss ich buchen?",
                  a: "Wir empfehlen eine Buchung mindestens 4–8 Wochen vor dem Event, besonders für Hochzeiten in der Hauptsaison (Mai–Oktober). Kurzfristige Buchungen sind nach Verfügbarkeit möglich – einfach anfragen!"
                },
                {
                  q: "Kann ich den Fotospiegel auch für eine Firmenfeier mieten?",
                  a: "Ja! Unser Magic Mirror eignet sich perfekt für Firmenfeiern, Weihnachtsfeiern, Jubiläen und Messen. Das Drucklayout kann mit eurem Firmenlogo individuell gestaltet werden."
                },
                {
                  q: "Was ist der Unterschied zwischen Fotospiegel und Fotobox?",
                  a: "Ein Fotospiegel (Magic Mirror) ist ein großer, eleganter Ganzkörperspiegel mit interaktivem Touchscreen – ideal für Hochzeiten und gehobene Events. Eine Fotobox ist kompakter und klassischer. Wir bieten beides an – sprich uns an, welches besser zu deinem Event passt."
                },
                {
                  q: "Wie viele Ausdrucke sind inklusive?",
                  a: "Im Classic-Paket sind 250 Ausdrucke inklusive, im Premium-Paket bis zu 500 Ausdrucke. Das reicht für die meisten Events locker aus. Jeder Gast kann sofort sein Erinnerungsfoto mitnehmen."
                },
                {
                  q: "Kann ich den Fotospiegel in Worms, Alzey oder Osthofen mieten?",
                  a: "Ja! Wir sind in Osthofen ansässig und liefern direkt nach Worms, Alzey, Osthofen und in die gesamte Umgebung. Kurze Wege bedeuten für dich günstige Lieferkosten und pünktliche Lieferung."
                },
              ].map((faq, i) => (
                <details key={i} className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold text-gray-900 list-none">
                    <span>{faq.q}</span>
                    <span className="ml-4 shrink-0 text-primary group-open:rotate-180 transition-transform duration-200">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lokale SEO Sektion */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-6 text-gray-900">
              Fotospiegel & Fotobox mieten in Frankenthal, Ludwigshafen, Worms & Alzey
            </h2>
            <div className="prose prose-gray max-w-none text-gray-600 space-y-4">
              <p>
                Du suchst einen <strong>Fotospiegel mieten in Worms</strong>, eine <strong>Fotobox mieten in Frankenthal</strong> oder einen <strong>Magic Mirror in Ludwigshafen</strong>? Augenblick Events ist dein lokaler Ansprechpartner für Premium-Fotospiegel und Fotobox-Verleih in der gesamten Region. Mit unserem Standort in Osthofen sind wir schnell bei dir – egal ob in <strong>Frankenthal</strong>, <strong>Ludwigshafen</strong>, Worms, Alzey, Oppenheim, Nierstein, Bingen oder Mainz.
              </p>
              <p>
                Unser <strong>Magic Mirror Fotospiegel</strong> ist das perfekte Highlight für <strong>Hochzeiten in Frankenthal</strong>, Geburtstagsfeiern in Ludwigshafen, Firmenfeiern in Worms oder private Events in Alzey und der gesamten Region Rhein-Neckar und Rheinhessen. Der elegante Goldrahmen, der rote Teppich und die goldenen Kordeln sorgen für einen VIP-Auftritt auf jedem Event.
              </p>
              <p>
                Im Gegensatz zu überregionalen Anbietern kennen wir die besten <strong>Hochzeitslocations in Rheinhessen</strong> – vom Weingut bis zur Eventscheune. Wir liefern pünktlich, bauen professionell auf und stehen während des gesamten Events als Ansprechpartner zur Verfügung. Nach der Feier holen wir alles wieder ab – du musst dich um nichts kümmern.
              </p>
              <p>
                Für <strong>Fotobox mieten Frankenthal</strong>, <strong>Fotospiegel mieten Ludwigshafen</strong>, <strong>Magic Mirror Worms</strong> oder <strong>Fotobox Alzey</strong> – kontaktiere uns jetzt und sichere dir deinen Wunschtermin für 2025 oder 2026.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Fotospiegel mieten Worms", "Fotobox mieten Frankenthal", "Magic Mirror Ludwigshafen", "Photobooth Rheinhessen", "Hochzeit Fotobox Worms", "Fotobox Firmenfeier Frankenthal", "Magic Mirror Hochzeit", "Fotospiegel leihen Alzey", "Fotobox mieten Ludwigshafen", "Magic Mirror Osthofen"].map(tag => (
                <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full border border-gray-200">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CookieBanner />
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663234853310/VNEAZQM38qzAD6TzimHaYW/logo-cropped_165e020d.png" alt="Augenblick Events" className="h-8 w-auto mb-6 filter brightness-0 invert" />
              <p className="text-gray-400 max-w-sm leading-relaxed">
                Wir machen dein Event unvergesslich. Premium Fotospiegel Verleih für Hochzeiten und Events in deiner Region.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg">Rechtliches</h4>
              <ul className="space-y-4 text-gray-400">
                <li><Link href="/impressum" className="hover:text-white transition-colors">Impressum</Link></li>
                <li><Link href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link></li>
                <li><Link href="/agb" className="hover:text-white transition-colors">AGB</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg">Kontakt</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <a href="mailto:info@augenblick-events.de" className="hover:text-white transition-colors">info@augenblick-events.de</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <a href="tel:+4917664099301" className="hover:text-white transition-colors">0176 64099301</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Augenblick Events. Alle Rechte vorbehalten.
          </div>
        </div>
      </footer>
    </div>
  );
}
