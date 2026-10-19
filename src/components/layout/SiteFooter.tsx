"use client";

import { ArrowUp, Instagram, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-ink-light border-t border-line/40 py-16 md:py-24 text-mist-muted relative z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-line/30">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif text-3xl font-bold tracking-[0.2em] text-mist block">
              CAP TIKUS
            </span>
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-amber block">
              1978 — Traditional Minahasan Spirit
            </span>
            <p className="text-sm leading-relaxed max-w-sm font-light">
              A premium digital brand experience celebrating the origin, craft, and contemporary presentation of North Sulawesi palm spirits.
            </p>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-mist block mb-4 font-semibold">
              Navigation
            </span>
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-xs uppercase tracking-wider hover:text-amber transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Socials & Contact */}
          <div className="md:col-span-4 space-y-3 font-mono text-xs">
            <span className="text-xs font-mono uppercase tracking-widest text-mist block mb-4 font-semibold">
              Location & Details
            </span>
            <div className="flex items-center gap-2 text-mist-muted">
              <MapPin className="w-4 h-4 text-amber shrink-0" />
              <span>South Minahasa, North Sulawesi, Indonesia</span>
            </div>
            <div className="flex items-center gap-2 text-mist-muted">
              <Mail className="w-4 h-4 text-amber shrink-0" />
              <span>info@captikus.id</span>
            </div>
            <div className="flex items-center gap-2 text-mist-muted">
              <Instagram className="w-4 h-4 text-amber shrink-0" />
              <span>@captikus.spirit</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-mist-muted/60">
          <div>
            © {new Date().getFullYear()} Cap Tikus Story. All Rights Reserved. Adults 21+ Only.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-amber transition-colors group focus:outline-none"
            aria-label="Scroll to top"
          >
            <span className="uppercase tracking-widest text-[11px]">Back to Top</span>
            <div className="w-8 h-8 rounded-full border border-line flex items-center justify-center group-hover:border-amber group-hover:bg-amber group-hover:text-ink transition-all">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
