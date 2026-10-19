"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS } from "@/config/products";
import { ProductItem } from "@/types";
import { CheckCircle2, AlertCircle, Info, Sparkles, X } from "lucide-react";

export function ProductCollection() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <section id="collection" className="py-16 md:py-24 bg-ink relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-mono text-amber font-semibold px-3 py-1 rounded-full bg-amber/10 border border-amber/20 inline-block mb-3">
              Koleksi Produk
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-mist font-bold tracking-tight">
              Ekspresi Cap Tikus
            </h2>
          </div>
          <p className="text-mist-muted max-w-md text-xs md:text-sm leading-relaxed">
            Koleksi spirit warisan yang dikemas secara profesional dengan transparansi asal-usul, standar kadar alkohol resmi, dan kualitas rasa modern.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {PRODUCTS.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-[#0a0e1c] rounded-2xl p-6 md:p-8 border border-white/10 flex flex-col justify-between hover:border-amber/40 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Product Visual Container */}
              <div className="relative w-full h-72 md:h-80 rounded-2xl bg-ink-light overflow-hidden flex items-center justify-center border border-line/40 group-hover:border-amber/30 transition-colors">
                {/* Background ambient radial glow */}
                <div className="absolute inset-0 bg-radial from-amber/20 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                <img
                  src={product.imagePlaceholder}
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />

                {/* Status Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold backdrop-blur-md border ${
                      product.verified
                        ? "bg-forest/80 text-emerald-300 border-emerald-500/40"
                        : "bg-amber/20 text-amber border-amber/40"
                    }`}
                  >
                    {product.verified ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5" />
                    )}
                    {product.availability}
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 z-10 font-mono text-xs text-mist-muted bg-ink/80 px-3 py-1 rounded-full border border-line">
                  {product.abv} • {product.volume}
                </div>
              </div>

              {/* Card Details */}
              <div className="mt-8 space-y-4">
                <div>
                  <span className="text-xs uppercase tracking-widest font-mono text-amber">
                    {product.category}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-mist mt-1 group-hover:text-amber transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-mist-muted italic mt-0.5">{product.tagline}</p>
                </div>

                <p className="text-sm text-mist-muted/90 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                {/* Tasting Notes Brief */}
                <div className="bg-ink-light/60 p-4 rounded-xl border border-line/40 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-amber font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Tasting Direction</span>
                  </div>
                  <p className="text-xs text-mist-muted leading-relaxed">
                    <strong className="text-mist font-medium">Nose:</strong> {product.tastingNotes.nose}
                  </p>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="w-full py-3.5 px-6 rounded-xl bg-ink-light border border-line hover:border-amber hover:bg-amber/10 text-mist hover:text-amber font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>Explore Tasting Profile</span>
                  <Info className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Detail View */}
      <AnimatePresence>
        {selectedProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/95 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="w-full max-w-2xl glass-panel p-8 rounded-3xl border border-amber/30 max-h-[90vh] overflow-y-auto relative"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-line flex items-center justify-center text-mist hover:text-amber transition-colors"
                aria-label="Close detail modal"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-mono uppercase tracking-widest text-amber font-semibold">
                {selectedProduct.category}
              </span>
              <h3 className="font-serif text-3xl font-bold text-mist mt-1">
                {selectedProduct.name}
              </h3>
              <p className="text-sm text-amber/80 font-mono mt-1">
                {selectedProduct.abv} • {selectedProduct.volume}
              </p>

              <div className="mt-6 space-y-4 text-sm text-mist-muted border-t border-line/50 pt-6">
                <div>
                  <h4 className="font-serif text-lg text-mist font-semibold mb-2">Description</h4>
                  <p className="leading-relaxed">{selectedProduct.description}</p>
                </div>

                <div className="bg-ink-light p-4 rounded-xl border border-line space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-amber font-bold">
                    Full Tasting Notes
                  </h4>
                  <p>
                    <strong className="text-mist">Nose:</strong> {selectedProduct.tastingNotes.nose}
                  </p>
                  <p>
                    <strong className="text-mist">Palate:</strong> {selectedProduct.tastingNotes.palate}
                  </p>
                  <p>
                    <strong className="text-mist">Finish:</strong> {selectedProduct.tastingNotes.finish}
                  </p>
                </div>

                <div>
                  <h4 className="font-serif text-base text-mist font-semibold mb-1">Serving Suggestion</h4>
                  <p className="text-xs leading-relaxed">{selectedProduct.servingSuggestion}</p>
                </div>

                <div>
                  <h4 className="font-serif text-base text-mist font-semibold mb-1">Culinary Pairings</h4>
                  <p className="text-xs leading-relaxed">{selectedProduct.pairingNotes}</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
