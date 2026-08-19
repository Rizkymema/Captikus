"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, AlertCircle, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function AgeGate() {
  const [isOpen, setIsOpen] = useState(false);
  const [underageState, setUnderageState] = useState(false);
  const confirmBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Check if user has already verified age
    const stored = localStorage.getItem("captikus_age_verified");
    if (!stored) {
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    if (isOpen && confirmBtnRef.current) {
      confirmBtnRef.current.focus();
    }
  }, [isOpen]);

  const handleConfirm = () => {
    localStorage.setItem("captikus_age_verified", "true");
    setIsOpen(false);
  };

  const handleDeny = () => {
    setUnderageState(true);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/95 backdrop-blur-xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-gate-title"
        aria-describedby="age-gate-desc"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-lg glass-panel p-8 md:p-10 rounded-2xl border border-line shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Ambient Light */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-amber/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-forest/40 rounded-full blur-3xl pointer-events-none" />

          {!underageState ? (
            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-amber/10 border border-amber/30 flex items-center justify-center text-amber">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-amber font-semibold">
                  Age Verification & Responsibility
                </span>
                <h2
                  id="age-gate-title"
                  className="font-serif text-3xl md:text-4xl text-mist font-bold mt-2 tracking-tight"
                >
                  Welcome to Cap Tikus
                </h2>
                <p
                  id="age-gate-desc"
                  className="text-sm text-mist-muted mt-3 leading-relaxed max-w-md mx-auto"
                >
                  Situs ini berisi konten mengenai minuman beralkohol tradisional Minahasa.
                  Apakah Anda telah berusia <strong>21 tahun atau lebih</strong> (atau usia legal minum alkohol di lokasi Anda)?
                </p>
              </div>

              <div className="w-full pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  ref={confirmBtnRef}
                  onClick={handleConfirm}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-amber hover:bg-amber-glow text-ink font-semibold text-sm tracking-wide transition-all shadow-lg hover:shadow-amber/25 focus:outline-none focus:ring-2 focus:ring-amber focus:ring-offset-2 focus:ring-offset-ink"
                >
                  Ya, Saya Berusia 21+
                </button>
                <button
                  onClick={handleDeny}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-ink-light border border-line hover:border-amber/40 text-mist-muted hover:text-mist text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-line"
                >
                  Saya Belum Cukup Usia
                </button>
              </div>

              <div className="pt-2 border-t border-line/60 w-full text-center">
                <p className="text-xs text-mist-muted/70 leading-relaxed">
                  {SITE_CONFIG.disclaimer}
                </p>
              </div>
            </div>
          ) : (
            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <AlertCircle className="w-8 h-8" />
              </div>

              <div>
                <h2 className="font-serif text-2xl text-mist font-bold">
                  Akses Dibatasi
                </h2>
                <p className="text-sm text-mist-muted mt-3 leading-relaxed">
                  Mohon maaf, Anda belum memenuhi batas usia legal untuk mengakses situs ini.
                  Terima kasih atas pengertian dan penghormatan Anda terhadap prinsip konsumsi bertanggung jawab.
                </p>
              </div>

              <a
                href="https://www.google.com"
                className="w-full py-3.5 px-6 rounded-xl bg-ink-light border border-line text-mist flex items-center justify-center gap-2 hover:border-amber/40 transition-all font-medium text-sm"
              >
                <span>Keluar ke Google</span>
                <ExternalLink className="w-4 h-4 text-amber" />
              </a>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
