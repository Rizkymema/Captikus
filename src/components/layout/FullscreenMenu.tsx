"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Instagram, Globe, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FullscreenMenu({ isOpen, onClose }: FullscreenMenuProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
        animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
        exit={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-50 bg-ink/98 backdrop-blur-2xl flex flex-col justify-between p-6 md:p-12 overflow-y-auto select-none"
        role="dialog"
        aria-label="Navigation Menu"
      >
        {/* Header bar in fullscreen menu */}
        <div className="flex items-center justify-between border-b border-line/40 pb-6 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-amber animate-ping" />
            <span className="font-serif text-2xl tracking-[0.25em] font-bold text-mist">
              CAP TIKUS
            </span>
            <span className="hidden md:inline-block text-xs font-mono text-amber/80 tracking-widest border border-amber/30 px-3 py-1 rounded-full bg-amber/10">
              1978 — Minahasa Spirit
            </span>
          </div>

          <button
            onClick={onClose}
            className="group flex items-center gap-3 px-5 py-2.5 rounded-full glass-panel border border-line hover:border-amber/50 text-mist hover:text-amber transition-all duration-300 focus:outline-none"
            aria-label="Close menu"
          >
            <span className="text-xs font-mono uppercase tracking-widest">Close</span>
            <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {/* Big Awwwards Navigation Links */}
        <div className="my-auto py-12 max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <nav className="lg:col-span-8 flex flex-col space-y-4 md:space-y-6">
            {SITE_CONFIG.navLinks.map((link, idx) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={onClose}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + idx * 0.08 }}
                className="group flex items-center justify-between border-b border-line/30 pb-4 text-mist hover:text-amber transition-colors"
              >
                <div className="flex items-baseline gap-6 md:gap-10">
                  <span className="text-xs md:text-sm font-mono text-amber/70 tracking-widest">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-4xl md:text-7xl font-bold tracking-tight group-hover:translate-x-4 transition-transform duration-300">
                    {link.label}
                  </span>
                </div>
                <div className="w-12 h-12 rounded-full border border-line/50 flex items-center justify-center group-hover:border-amber group-hover:bg-amber group-hover:text-ink transition-all duration-300">
                  <ArrowUpRight className="w-6 h-6 group-hover:rotate-45 transition-transform duration-300" />
                </div>
              </motion.a>
            ))}
          </nav>

          {/* Socials & Brand Context Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-4 glass-panel p-8 rounded-3xl border border-line space-y-6"
          >
            <div>
              <span className="text-xs font-mono text-amber uppercase tracking-widest block mb-1">
                Heritage Provenance
              </span>
              <p className="text-sm text-mist-muted leading-relaxed">
                Volcanic Highland Aren Sap Spirit from South Minahasa, North Sulawesi, Indonesia. Tapped naturally at dawn.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-line/40 text-xs">
              <span className="text-xs font-mono uppercase tracking-widest text-mist block">
                Connect & Socials
              </span>
              <div className="flex flex-col space-y-2 font-mono text-mist-muted">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-amber transition-colors"
                >
                  <Instagram className="w-4 h-4 text-amber" />
                  <span>@captikus.spirit</span>
                </a>
                <a
                  href="mailto:info@captikus.id"
                  className="flex items-center gap-2 hover:text-amber transition-colors"
                >
                  <Mail className="w-4 h-4 text-amber" />
                  <span>info@captikus.id</span>
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber" />
                  <span>Manado, North Sulawesi, ID</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer info inside menu */}
        <div className="max-w-7xl mx-auto w-full border-t border-line/40 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-mist-muted/70 font-mono">
          <div>
            <span className="text-amber">Minahasa Aren Tradition</span> — Adults 21+ Only.
          </div>
          <div>{SITE_CONFIG.disclaimer}</div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
