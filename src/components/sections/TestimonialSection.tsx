"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Sparkles } from "lucide-react";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  location: string;
  category: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "Cap Tikus is an extraordinary Indonesian spirit — intense yet clean, carrying the earthy mineral warmth of volcanic soil and wild Aren nectar. It elevates traditional mixology to global standards.",
    author: "Chef & Beverage Director",
    title: "Contemporary Indonesian Fine Dining",
    location: "Jakarta, Indonesia",
    category: "Culinary & Mixology",
  },
  {
    id: "2",
    quote:
      "In Minahasan tradition, drinking saguer and Cap Tikus is never about excess — it is an act of togetherness (Mapalus) that binds our community and honors the dignity of our highland farmers.",
    author: "Minahasan Cultural Historian",
    title: "Highland Heritage Foundation",
    location: "Manado, North Sulawesi",
    category: "Cultural Heritage",
  },
  {
    id: "3",
    quote:
      "When subbed into a classic cocktail base, Cap Tikus brings an incomparable botanical complexity. The natural ester notes from slow firewood distillation create unforgettable signature serves.",
    author: "Master Bartender",
    title: "Asia's 50 Best Bars Selection",
    location: "Bali, Indonesia",
    category: "Bar Culture",
  },
];

export function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-16 md:py-24 bg-ink-light relative overflow-hidden border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-amber font-semibold px-3 py-1 rounded-full bg-amber/10 border border-amber/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Perspektif & Kesaksian</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-mist-muted">
            <span className="text-amber font-bold">0{currentIndex + 1}</span>
            <span>/</span>
            <span>0{TESTIMONIALS.length}</span>
          </div>
        </div>

        {/* Slider Container */}
        <div className="bg-[#0a0e1c] p-8 md:p-14 rounded-2xl border border-white/10 relative overflow-hidden">
          <Quote className="w-14 h-14 text-amber/10 absolute top-6 left-6 -z-0 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative z-10 space-y-6"
            >
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber font-semibold bg-amber/10 px-3 py-1 rounded-full border border-amber/30 inline-block">
                {current.category}
              </span>

              <p className="font-serif text-2xl md:text-4xl md:leading-[1.3] text-mist font-medium tracking-tight">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="pt-6 border-t border-line/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h4 className="font-serif text-xl font-bold text-mist">{current.author}</h4>
                  <p className="text-xs font-mono text-amber/80 mt-0.5">{current.title}</p>
                </div>
                <div className="text-xs font-mono text-mist-muted/70">{current.location}</div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Controls */}
          <div className="mt-8 pt-6 border-t border-line/30 flex items-center justify-between">
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex ? "w-8 bg-amber" : "w-2 bg-mist/20"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-mist hover:text-amber hover:border-amber/50 transition-all"
                aria-label="Previous story"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-mist hover:text-amber hover:border-amber/50 transition-all"
                aria-label="Next story"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
