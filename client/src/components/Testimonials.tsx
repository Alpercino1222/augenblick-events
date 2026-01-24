import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    id: 1,
    name: "Julia S.",
    role: "Hochzeit in Worms",
    text: "Danke – eure Fotobox war der Hit auf unserer Hochzeit! Die Gäste hatten so viel Spaß und die Ausdrucke sind eine tolle Erinnerung.",
    rating: 5
  },
  {
    id: 2,
    name: "Markus & Sarah",
    role: "Geburtstag in Osthofen",
    text: "Super unkomplizierte Abwicklung. Der Spiegel sieht sehr edel aus und die Bildqualität ist top. Gerne wieder!",
    rating: 5
  },
  {
    id: 3,
    name: "Praxis Dr. Weber",
    role: "Praxisfeier in Alzey",
    text: "Ein echtes Highlight für unser Team-Event. Der Service war erstklassig, Auf- und Abbau liefen reibungslos und pünktlich.",
    rating: 5
  },
  {
    id: 4,
    name: "Lisa & Tom",
    role: "Polterabend in Monsheim",
    text: "Die Requisiten waren der Hammer! Wir haben Tränen gelacht. Alper ist super nett und hat uns alles perfekt erklärt.",
    rating: 5
  },
  {
    id: 5,
    name: "Sabine K.",
    role: "50. Geburtstag in Westhofen",
    text: "Ich war erst skeptisch wegen der Technik, aber der Spiegel ist kinderleicht zu bedienen. Meine Gäste waren begeistert!",
    rating: 5
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((curr) => (curr + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((curr) => (curr - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-gray-900">Das sagen unsere Kunden</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Echte Stimmen von echten Events. Wir geben alles, damit deine Feier unvergesslich wird.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Slider Content */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-gray-100 relative z-10">
            <div className="flex flex-col items-center text-center">
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <blockquote className="text-xl md:text-2xl font-medium text-gray-900 mb-8 leading-relaxed">
                "{testimonials[current].text}"
              </blockquote>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl mb-3">
                  {testimonials[current].name.charAt(0)}
                </div>
                <cite className="not-italic font-bold text-gray-900 block">
                  {testimonials[current].name}
                </cite>
                <span className="text-sm text-gray-500 block mt-1">
                  {testimonials[current].role}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={prev}
              className="rounded-full w-12 h-12 border-gray-200 hover:bg-white hover:border-primary hover:text-primary transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={next}
              className="rounded-full w-12 h-12 border-gray-200 hover:bg-white hover:border-primary hover:text-primary transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 -left-4 md:-left-12 w-24 h-24 bg-primary/5 rounded-full blur-2xl -translate-y-1/2" />
          <div className="absolute top-1/2 -right-4 md:-right-12 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl -translate-y-1/2" />
        </div>
      </div>
    </section>
  );
}
