"use client";

import { motion } from "framer-motion";
import { Droplet, Flame, ShieldCheck, Sparkles, Award, CheckCircle2 } from "lucide-react";

export function BentoSection() {
  return (
    <section id="craft" className="py-16 md:py-24 bg-ink-light relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-amber text-xs font-mono uppercase tracking-[0.25em] mb-2 font-semibold px-3 py-1 rounded-full bg-amber/10 border border-amber/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Arsitektur Kerajinan Pegunungan</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-mist font-bold tracking-tight mt-2">
            Pilar Utama Cap Tikus
          </h2>
          <p className="text-mist-muted mt-3 text-sm md:text-base leading-relaxed font-light">
            Memadukan alkimia nira alam pegunungan dengan standar kemurnian dan transparansi hukum modern.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Main Feature (Span 8) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-8 bg-[#0a0e1c] p-8 md:p-10 rounded-2xl border border-white/10 relative overflow-hidden group min-h-[380px] flex flex-col justify-between"
          >
            {/* Background image & gradient overlay */}
            <div className="absolute inset-0 z-0">
              <img
                src="/sequence/craft/ezgif-frame-120.webp"
                alt="Proses Penyadapan Nira Aren Pegunungan"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1c] via-[#0a0e1c]/80 to-transparent" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-semibold text-amber bg-amber/10 px-3.5 py-1 rounded-full border border-amber/30 uppercase tracking-wider">
                  Nira Pegunungan
                </span>
                <Droplet className="w-5 h-5 text-amber" />
              </div>
              <h3 className="font-serif text-2xl md:text-4xl font-bold text-mist tracking-tight max-w-xl">
                Nira Aren Liar Murni (Saguer)
              </h3>
              <p className="mt-3 text-xs md:text-sm text-mist-muted max-w-lg leading-relaxed font-light">
                Dipanen secara manual dua kali sehari saat fajar dan senja oleh penyadap lokal berpengalaman yang memanjat hingga ketinggian 25 meter di kanopi hutan.
              </p>
            </div>

            <div className="relative z-10 pt-5 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs font-mono text-mist-muted">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber" />
                <span>100% Nira Murni Alami</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber" />
                <span>Tanah Vulkanik Mineral</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber" />
                <span>Wadah Bambu Tradisional</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Blue Flame Proof Lore (Span 4) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-4 bg-[#0a0e1c] p-8 rounded-2xl border border-amber/30 flex flex-col justify-between relative overflow-hidden group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber/10 flex items-center justify-center text-amber mb-5 border border-amber/30">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-amber uppercase tracking-wider block mb-1 font-semibold">
                Tradisi Nyala Api
              </span>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-mist">
                Uji Nyala Api Biru Murni
              </h3>
              <p className="text-xs md:text-sm text-mist-muted mt-2.5 leading-relaxed font-light">
                Dalam tradisi Minahasa, kualitas penyulingan diuji dengan menyalakan tetesan spirit di atas cawan kayu — nyala api biru yang terang menandakan hasil sulingan murni tanpa campuran air.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-amber/20 text-xs font-mono text-amber">
              Standar Modern: Kadar Resmi 45% ABV BPOM
            </div>
          </motion.div>

          {/* Card 3: Slow Fire Distillation (Span 4) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-4 bg-[#0a0e1c] p-8 rounded-2xl border border-white/10 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono text-amber uppercase tracking-wider font-semibold">
                  Alkimia Tembaga
                </span>
                <Sparkles className="w-4 h-4 text-amber/80" />
              </div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-mist">
                Penyulingan Kayu Bakar Lambat
              </h3>
              <p className="text-xs md:text-sm text-mist-muted mt-2.5 leading-relaxed font-light">
                Uap alkohol naik melalui pipa bambu menuju tabung kondensasi berpendingin air pegunungan, menjaga profil aroma botanical alami.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs font-mono text-mist-muted">
              Durasi Penyulingan: 24 hingga 36 Jam
            </div>
          </motion.div>

          {/* Card 4: Modern BPOM Compliance (Span 8) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-8 bg-[#0a0e1c] p-8 md:p-9 rounded-2xl border border-white/10 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30 uppercase tracking-wider mb-3">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Resmi Terdaftar BPOM & Pita Cukai</span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-mist">
                  Keamanan & Transparansi Modern
                </h3>
                <p className="text-xs md:text-sm text-mist-muted mt-2 max-w-xl leading-relaxed font-light">
                  Hasil sulingan melalui proses filtrasi ganda, uji laboratorium, dan pelekatan pita cukai legal untuk menjamin 100% standar keamanan pangan.
                </p>
              </div>

              <div className="shrink-0 flex items-center justify-center w-20 h-20 rounded-xl bg-amber/10 border border-amber/20 text-amber">
                <Award className="w-10 h-10" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
