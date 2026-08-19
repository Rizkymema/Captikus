"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed, Wine, Compass, HeartHandshake } from "lucide-react";

export function CultureSection() {
  return (
    <section id="culture" className="py-16 md:py-24 bg-ink-light relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-mono text-amber font-semibold px-3 py-1 rounded-full bg-amber/10 border border-amber/20 inline-block mb-3">
            Budaya & Penyajian Modern
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-mist font-bold tracking-tight">
            Ritual & Kehangatan Ramah Tamah
          </h2>
          <p className="text-mist-muted mt-3 text-xs md:text-sm leading-relaxed">
            Cap Tikus merupakan elemen penting dalam kebersamaan Minahasa (<em>Mapalus</em>). Temukan bagaimana mixologist dan peracik sajian menghadirkan spirit tradisional ini di meja hidangan modern.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1: Culinary Pairing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#0a0e1c] p-6 md:p-8 rounded-2xl border border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber/10 border border-amber/20 flex items-center justify-center text-amber mb-5">
                <UtensilsCrossed className="w-5 h-5" />
              </div>

              <h3 className="font-serif text-xl md:text-2xl font-bold text-mist">
                Pendamping Kuliner Pegunungan
              </h3>
              <p className="text-xs font-mono text-amber mt-1 uppercase tracking-wider">
                Rempah & Aromatik Minahasa
              </p>

              <p className="text-xs md:text-sm text-mist-muted mt-3 leading-relaxed">
                Rasa hangat dan kering dari Cap Tikus menyeimbangkan minyak gurih serta kepedasan lemon & cabai khas masakan Sulawesi Utara.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 space-y-1.5 text-xs text-mist-muted font-mono">
              <p>• <strong className="text-mist">Sup Brenebon:</strong> Kuah kaldu pala hangat</p>
              <p>• <strong className="text-mist">Rica-Rica:</strong> Pedas rempah & daun jeruk</p>
              <p>• <strong className="text-mist">Dabu-Dabu:</strong> Kesegaran tomat & jeruk lemon</p>
            </div>
          </motion.div>

          {/* Pillar 2: Mixology & Serve */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#0a0e1c] p-6 md:p-8 rounded-2xl border border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber/10 border border-amber/20 flex items-center justify-center text-amber mb-5">
                <Wine className="w-5 h-5" />
              </div>

              <h3 className="font-serif text-xl md:text-2xl font-bold text-mist">
                Alkimia Koktail Kontemporer
              </h3>
              <p className="text-xs font-mono text-amber mt-1 uppercase tracking-wider">
                Bahan Dasar Spirit Warisan
              </p>

              <p className="text-xs md:text-sm text-mist-muted mt-3 leading-relaxed">
                Para bartender terkemuka Indonesia menggunakan Cap Tikus sebagai basis koktail berkelas untuk menciptakan rasa asam segar, pahit herbal, atau sajian highball eksotis.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 space-y-1.5 text-xs text-mist-muted font-mono">
              <p>• <strong className="text-mist">Minahasa Sour:</strong> Cap Tikus, lemon, sirup Aren</p>
              <p>• <strong className="text-mist">Bamboo Highball:</strong> Spirit dingin, tonik, pandan</p>
              <p>• <strong className="text-mist">Neat Ritual:</strong> Disajikan dingin 14°C di gelas berat</p>
            </div>
          </motion.div>

          {/* Pillar 3: Respectful Intention */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#0a0e1c] p-6 md:p-8 rounded-2xl border border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber/10 border border-amber/20 flex items-center justify-center text-amber mb-5">
                <HeartHandshake className="w-5 h-5" />
              </div>

              <h3 className="font-serif text-xl md:text-2xl font-bold text-mist">
                Mapalus & Penghormatan Budaya
              </h3>
              <p className="text-xs font-mono text-amber mt-1 uppercase tracking-wider">
                Warisan Bersama & Kebijaksanaan
              </p>

              <p className="text-xs md:text-sm text-mist-muted mt-3 leading-relaxed">
                Tradisi kumpul Minahasa menjunjung tinggi rasa hormat kepada para petani penyadap. Dinikmati secara bijak bersama percakapan bermakna.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 space-y-1.5 text-xs text-mist-muted font-mono">
              <p>• Nikmati perlahan bersama hidangan & air segar</p>
              <p>• Hormati batasan umur dan norma lokal</p>
              <p>• Rayakan kerajinan, bukan konsumsi berlebih</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
