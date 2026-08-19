"use client";

import { motion } from "framer-motion";
import { TRUST_ITEMS } from "@/config/trust";
import { ShieldCheck, FileCheck, CheckCircle2, AlertTriangle, Building2 } from "lucide-react";

export function TrustSection() {
  return (
    <section id="provenance" className="py-16 md:py-24 bg-ink relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-mono text-amber font-semibold px-3 py-1 rounded-full bg-amber/10 border border-amber/20 inline-block mb-3">
            Asal Usul & Integritas
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-mist font-bold tracking-tight">
            Transparansi Legalitas & Warisan
          </h2>
          <p className="text-mist-muted mt-3 text-xs md:text-sm leading-relaxed">
            Kami menjaga batas yang jelas antara tradisi budaya luhur dan sertifikasi legalitas produk modern. Setiap informasi ditampilkan dengan status verifikasi faktual.
          </p>
        </div>

        {/* Provenance Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRUST_ITEMS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-[#0a0e1c] p-6 md:p-8 rounded-2xl border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-amber font-semibold bg-amber/10 px-3 py-1 rounded-full border border-amber/20">
                    {item.category}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold ${
                      item.verified
                        ? "bg-forest/80 text-emerald-300 border border-emerald-500/40"
                        : "bg-amber/20 text-amber border border-amber/40"
                    }`}
                  >
                    {item.verified ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified Fact
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Pending Verification
                      </>
                    )}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-mist">
                  {item.title}
                </h3>

                <p className="text-sm text-mist-muted mt-3 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-line/40 flex items-center justify-between text-xs text-mist-muted font-mono">
                <span>STATUS TAG:</span>
                <span className="text-amber">{item.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compliance Notice Disclaimer Box */}
        <div className="mt-12 p-6 rounded-2xl bg-ink-light border border-line/60 flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs text-mist-muted">
          <Building2 className="w-6 h-6 text-amber shrink-0" />
          <div>
            <strong className="text-mist block mb-0.5 font-semibold">
              Distillery & Licensing Disclaimer
            </strong>
            This digital platform serves as a cultural brand storytelling portal. Commercial batch production, BPOM numbers, legal distributor licenses, and excise duty compliance belong exclusively to authorized bottled brand entities in North Sulawesi, Indonesia.
          </div>
        </div>
      </div>
    </section>
  );
}
