"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-16 md:py-24 bg-[#0a0e1c] relative overflow-hidden border-t border-white/10 z-20 select-none">
      {/* Subtle Ambient Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-amber/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-5"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber/10 border border-amber/20 text-amber font-mono text-xs uppercase tracking-[0.25em] mx-auto font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Semangat Minahasa</span>
          </div>

          <h2 className="font-serif text-3xl md:text-6xl font-bold tracking-tight text-mist uppercase leading-tight">
            Warisan Keharuman Pegunungan
          </h2>

          <p className="text-mist-muted max-w-lg mx-auto text-xs md:text-sm leading-relaxed font-light">
            Melestarikan tradisi nira Aren Minahasa melalui kerajinan luhur, transparansi asal-usul, dan standar penyajian modern.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="#collection"
              className="group relative inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-full bg-amber hover:bg-amber-glow text-ink font-semibold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-xl hover:shadow-amber/20 hover:scale-105 w-full sm:w-auto"
            >
              <span>Jelajahi Koleksi</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#provenance"
              className="inline-flex items-center justify-center gap-2 py-3.5 px-7 rounded-full bg-white/5 border border-white/10 hover:border-amber/40 text-mist text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 w-full sm:w-auto"
            >
              <ShieldCheck className="w-4 h-4 text-amber" />
              <span>Verifikasi Legalitas</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
