"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { FullscreenMenu } from "./FullscreenMenu";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Check if scrolled past top bar
      if (currentScrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scroll Direction Logic:
      // Hide header on scroll DOWN, Show header on scroll UP
      if (currentScrollY > lastScrollYRef.current && currentScrollY > 80) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 transform ${
          isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        } ${
          isScrolled
            ? "py-3 bg-ink/85 backdrop-blur-2xl border-b border-line/60 shadow-2xl"
            : "py-6 bg-gradient-to-b from-ink/90 via-ink/40 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Typographic Logo */}
          <a
            href="#"
            className="group flex flex-col focus:outline-none focus:ring-2 focus:ring-amber rounded-sm"
            aria-label="Cap Tikus Home"
          >
            <span className="font-serif text-xl md:text-2xl font-bold tracking-[0.25em] text-mist group-hover:text-amber transition-colors">
              CAP TIKUS
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-amber/80 font-mono -mt-0.5">
              1978 — Minahasa Spirit
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] font-medium text-mist-muted hover:text-amber transition-colors focus:outline-none focus:text-amber relative group py-1"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Action & Menu Button */}
          <div className="flex items-center space-x-4">
            <a
              href="#collection"
              className="hidden lg:inline-flex py-2.5 px-5 rounded-full border border-amber/40 bg-amber/10 hover:bg-amber hover:text-ink text-amber text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-lg hover:shadow-amber/20 items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explore Collection</span>
            </a>

            <button
              onClick={() => setMenuOpen(true)}
              className="group py-2 px-4 rounded-full glass-panel border border-line hover:border-amber/50 flex items-center gap-2 text-mist hover:text-amber transition-all duration-300 focus:outline-none"
              aria-label="Open Navigation Menu"
            >
              <span className="text-xs font-mono uppercase tracking-widest">Menu</span>
              <Menu className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </header>

      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
