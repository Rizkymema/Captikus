"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface StatItemProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  subtitle: string;
}

function StatCounter({ value, suffix = "", prefix = "", label, subtitle }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // ms
    const steps = 60;
    const increment = value / steps;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="bg-[#0a0e1c] p-6 md:p-8 rounded-2xl border border-white/10 hover:border-amber/30 transition-colors flex flex-col justify-between">
      <div>
        <div className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-mist">
          {prefix}
          {count}
          <span className="text-amber font-light">{suffix}</span>
        </div>
        <h3 className="font-mono text-xs md:text-sm font-semibold uppercase tracking-widest text-amber mt-3">
          {label}
        </h3>
      </div>
      <p className="text-xs text-mist-muted mt-3 leading-relaxed font-light">
        {subtitle}
      </p>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="py-16 md:py-24 bg-ink relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber font-semibold px-3 py-1 rounded-full bg-amber/10 border border-amber/20 inline-block mb-3">
            Metrik Warisan
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-mist font-bold tracking-tight">
            Fakta & Statistik Kunci
          </h2>
          <p className="text-mist-muted mt-2.5 text-xs md:text-sm font-light">
            Mengukur dedikasi kerajinan, asal usul, dan standar mutu spirit Cap Tikus Minahasa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCounter
            value={1978}
            label="Tahun Dokumentasi Resmi"
            subtitle="Tahun dokumentasi dan standarisasi botol warisan Minahasa Selatan."
          />
          <StatCounter
            value={45}
            suffix="%"
            label="Kadar Resmi Alkohol (ABV)"
            subtitle="Konsentrasi ethanol teruji lab BPOM untuk profil rasa optimal."
          />
          <StatCounter
            value={300}
            suffix="+"
            label="Penyadap Lokal"
            subtitle="Petani lokal Minahasa yang melestarikan tradisi panen nira aren."
          />
          <StatCounter
            value={100}
            suffix="%"
            label="Nira Aren Pegunungan"
            subtitle="Nira murni Arenga pinnata tanpa perisa atau pewarna buatan."
          />
        </div>
      </div>
    </section>
  );
}
