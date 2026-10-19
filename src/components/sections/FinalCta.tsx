"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, CheckCircle2, X } from "lucide-react";

export function FinalCta() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="py-28 md:py-36 bg-gradient-to-b from-ink via-forest-deep to-ink relative overflow-hidden text-center">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 space-y-8">
        <span className="text-xs uppercase tracking-[0.35em] font-mono text-amber font-semibold bg-amber/10 px-4 py-1.5 rounded-full border border-amber/20">
          Heritage • Hospitality • Place
        </span>

        <h2 className="font-serif text-4xl md:text-7xl text-mist font-bold tracking-tight leading-tight">
          Follow the story. <br />
          <span className="text-gradient-amber">Taste with intention.</span>
        </h2>

        <p className="text-mist-muted max-w-xl mx-auto text-base md:text-lg leading-relaxed">
          From the volcanic highlands of Minahasa to modern tables across the archipelago. Experience Cap Tikus responsibly with respect for culture, land, and community.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setModalOpen(true)}
            className="w-full sm:w-auto py-4 px-8 rounded-full bg-amber hover:bg-amber-glow text-ink font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl shadow-amber/20 hover:scale-105 flex items-center justify-center gap-3"
          >
            <span>Find Verified Outlets</span>
            <MapPin className="w-4 h-4" />
          </button>

          <a
            href="#origin"
            className="w-full sm:w-auto py-4 px-8 rounded-full glass-panel border border-line hover:border-amber/50 text-mist hover:text-amber font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span>Revisit Story</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Verified Outlets Modal Placeholder */}
      <AnimatePresence>
        {modalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/95 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg glass-panel p-8 rounded-3xl border border-amber/30 text-left relative"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-line flex items-center justify-center text-mist hover:text-amber transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-amber/10 border border-amber/30 flex items-center justify-center text-amber mb-4">
                <MapPin className="w-6 h-6" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-mist">
                Verified Retail Outlets
              </h3>
              <p className="text-xs font-mono text-amber mt-1">
                Official Distribution Partner Directory
              </p>

              <div className="mt-6 space-y-3 text-xs text-mist-muted border-t border-line/50 pt-4">
                <div className="p-3 bg-ink-light rounded-xl border border-line flex items-center justify-between">
                  <div>
                    <strong className="text-mist block text-sm">Manado International Airport Outlets</strong>
                    <span>Official Excise Sealed Retailers • North Sulawesi</span>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                </div>

                <div className="p-3 bg-ink-light rounded-xl border border-line flex items-center justify-between">
                  <div>
                    <strong className="text-mist block text-sm">Authorized Hotel & Hospitality Partners</strong>
                    <span>Manado, Tomohon, Bitung & Jakarta Speakeasies</span>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                </div>
              </div>

              <p className="text-[11px] text-mist-muted/70 mt-6 italic">
                * Note: Availability subject to local licensing and age verification. Always request official excise-stamped bottles.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
