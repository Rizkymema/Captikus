"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Sparkles } from "lucide-react";

interface CharacterProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function Character({ children, progress, range }: CharacterProps) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const color = useTransform(progress, range, ["rgba(245, 240, 232, 0.2)", "rgba(245, 240, 232, 1)"]);

  return (
    <motion.span style={{ opacity, color }} className="inline-block transition-colors duration-100">
      {children === " " ? "\u00A0" : children}
    </motion.span>
  );
}

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.95", "end 0.15"],
  });



  const statementText =
    "Dari kanopi pohon aren liar di dataran tinggi Minahasa Selatan, Cap Tikus lahir melalui tradisi ratusan tahun. Dipetik secara manual saat fajar oleh para penyadap lokal, difermentasi secara alami, dan disuling perlahan di atas tungku kayu bakar — mengubah nira manis Aren menjadi spirit asli yang sarat akan karakter dan kebanggaan.";

  const words = statementText.split(" ");
  let totalChars = 0;
  words.forEach((w) => (totalChars += w.length + 1));

  let charCounter = 0;

  return (
    <section
      ref={containerRef}
      id="about"
      className="py-16 md:py-28 bg-ink relative z-20"
    >
      {/* Dynamic Curved Arch Divider */}
      <div className="absolute -top-16 md:-top-28 left-0 right-0 h-16 md:h-28 pointer-events-none overflow-hidden z-30">
        <svg
          viewBox="0 0 1440 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full text-ink fill-current scale-105"
          preserveAspectRatio="none"
        >
          <path d="M0,140 Q720,0 1440,140 L1440,140 L0,140 Z" />
        </svg>
      </div>

      {/* Gradasi Soft Gradient Masking di Atas Lengkungan */}
      <div className="absolute -top-32 md:-top-48 left-0 right-0 h-32 md:h-48 bg-gradient-to-b from-transparent via-ink/70 to-ink pointer-events-none z-20" />

      {/* Subtle Ambient Accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[450px] h-[450px] bg-amber/10 rounded-full blur-[130px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center flex flex-col items-center relative z-10">
        {/* Section Header Badge */}
        <div className="inline-flex items-center justify-center gap-2 text-amber text-xs font-mono uppercase tracking-[0.25em] mb-4 font-semibold px-3.5 py-1.5 rounded-full bg-amber/10 border border-amber/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Warisan Leluhur Minahasa</span>
        </div>

        {/* Headline / Character-by-Character Scroll Scrubbed Reveal */}
        <div className="font-serif text-2xl md:text-4xl md:leading-[1.4] font-bold tracking-tight text-mist max-w-3xl mx-auto text-center drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
          {words.map((word, wordIndex) => {
            const wordChars = word.split("");
            return (
              <span key={wordIndex} className="inline-block whitespace-nowrap mr-2.5 mb-1.5">
                {wordChars.map((char, charIndex) => {
                  const start = charCounter / totalChars;
                  charCounter += 1;
                  const end = charCounter / totalChars;
                  return (
                    <Character key={charIndex} progress={scrollYProgress} range={[start, end]}>
                      {char}
                    </Character>
                  );
                })}
                {/* Space character */}
                {(() => {
                  const start = charCounter / totalChars;
                  charCounter += 1;
                  const end = charCounter / totalChars;
                  return (
                    <Character progress={scrollYProgress} range={[start, end]}>
                      {" "}
                    </Character>
                  );
                })()}
              </span>
            );
          })}
        </div>

        {/* 3 Pillar Solid Obsidian Cards */}
        <div className="mt-14 pt-8 border-t border-line/40 grid grid-cols-1 md:grid-cols-3 gap-6 text-mist-muted text-sm font-light text-left w-full relative z-10">
          <div className="bg-[#0a0e1c] border border-white/10 hover:border-amber/30 transition-colors p-6 rounded-2xl">
            <span className="text-amber font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
              Asal Usul Alami
            </span>
            <p className="leading-relaxed text-mist/80 text-xs md:text-sm">
              100% Nira Aren (Saguer) murni yang dipetik dari pohon Arenga pinnata liar di tanah vulkanik yang kaya mineral.
            </p>
          </div>
          <div className="bg-[#0a0e1c] border border-white/10 hover:border-amber/30 transition-colors p-6 rounded-2xl">
            <span className="text-amber font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
              Penyulingan Tradisional
            </span>
            <p className="leading-relaxed text-mist/80 text-xs md:text-sm">
              Dipanaskan perlahan dengan kayu bakar pada ketel tembaga tradisional dan bambu, didinginkan oleh air pegunungan.
            </p>
          </div>
          <div className="bg-[#0a0e1c] border border-white/10 hover:border-amber/30 transition-colors p-6 rounded-2xl">
            <span className="text-amber font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
              Kemurnian & Standar Legal
            </span>
            <p className="leading-relaxed text-mist/80 text-xs md:text-sm">
              Melalui penyaringan ganda dengan kadar 45% ABV yang terstandarisasi di bawah sertifikasi resmi BPOM dan pita cukai.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
