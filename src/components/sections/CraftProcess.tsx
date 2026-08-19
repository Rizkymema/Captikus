"use client";

import { motion } from "framer-motion";
import { Droplet, Flame, Sparkles, ShieldAlert, Award } from "lucide-react";
import { CraftStage } from "@/types";

const STAGES: CraftStage[] = [
  {
    step: "01",
    title: "Sap Collection",
    localName: "Saguer",
    subtitle: "Highland Palm Nectar",
    description:
      "Fresh, sweet sap tapped manually from the flowering spadix of the wild Arenga pinnata palm high in Minahasa's volcanic soil.",
    details: [
      "Harvested twice daily at dawn & dusk",
      "Collected in traditional bamboo containers (pola)",
      "Unpasteurized natural highland nectar",
    ],
    icon: "droplet",
  },
  {
    step: "02",
    title: "Natural Fermentation",
    localName: "Pemeraman",
    subtitle: "Microbial Transformation",
    description:
      "Spontaneous wild yeast fermentation converts the rich palm sugars into a mild, fragrant palm wine over 24 to 48 hours.",
    details: [
      "Wild native yeast cultures",
      "Temperature controlled by dense forest shade",
      "Low-alcohol base prepared for copper stills",
    ],
    icon: "sparkles",
  },
  {
    step: "03",
    title: "Fire Distillation",
    localName: "Penyulingan",
    subtitle: "Vapor & Condensation",
    description:
      "Traditional wooden or copper boilers are heated over hardwood fires. Alcohol vapors rise through bamboo piping and condense into spirit.",
    details: [
      "Slow firewood vapor extraction",
      "Condensation cooled by mountain river water",
      "High-proof spirit cut and collected",
    ],
    icon: "flame",
  },
  {
    step: "04",
    title: "Modern Refining",
    localName: "Penyaringan & Botol",
    subtitle: "Purity & Quality Assurance",
    description:
      "Raw distillate is double-filtered, rested to harmonize botanical esters, and bottled to strictly comply with BPOM food safety standards.",
    details: [
      "Multi-stage carbon filtration",
      "Standardized 45% ABV consistency",
      "Official excise stamp seal",
    ],
    icon: "award",
  },
];

export function CraftProcess() {
  return (
    <section id="craft" className="py-24 md:py-32 bg-ink-light relative overflow-hidden border-t border-line">
      {/* Background Accent Lines */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <span className="text-xs uppercase tracking-[0.3em] font-mono text-amber font-semibold">
            Process & Technique
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-mist font-bold mt-3 tracking-tight">
            The Craft, Explained
          </h2>
          <p className="text-mist-muted mt-4 text-base md:text-lg leading-relaxed">
            From the flowering Aren canopy to the crystal liquid in the glass, Cap Tikus follows a 4-stage alchemy combining ancestral wisdom with modern distillation standards.
          </p>
        </div>

        {/* 4 Stage Editorial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {STAGES.map((stage, idx) => (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-2xl border border-line flex flex-col justify-between hover:border-amber/40 transition-all duration-300 group"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs font-bold text-amber bg-amber/10 px-3 py-1 rounded-full border border-amber/20">
                    STAGE {stage.step}
                  </span>
                  {stage.icon === "droplet" && <Droplet className="w-5 h-5 text-amber/60 group-hover:text-amber transition-colors" />}
                  {stage.icon === "sparkles" && <Sparkles className="w-5 h-5 text-amber/60 group-hover:text-amber transition-colors" />}
                  {stage.icon === "flame" && <Flame className="w-5 h-5 text-amber/60 group-hover:text-amber transition-colors" />}
                  {stage.icon === "award" && <Award className="w-5 h-5 text-amber/60 group-hover:text-amber transition-colors" />}
                </div>

                <h3 className="font-serif text-2xl font-bold text-mist group-hover:text-amber transition-colors">
                  {stage.title}
                </h3>
                {stage.localName && (
                  <span className="text-xs font-mono text-amber/80 uppercase tracking-widest block mt-1">
                    ({stage.localName})
                  </span>
                )}
                <p className="text-xs text-mist-muted/80 mt-1 uppercase tracking-wider font-mono">
                  {stage.subtitle}
                </p>

                <p className="text-sm text-mist-muted mt-4 leading-relaxed">
                  {stage.description}
                </p>
              </div>

              {/* Bullet details */}
              <div className="mt-8 pt-4 border-t border-line/50 space-y-2">
                {stage.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-2 text-xs text-mist-muted/90">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber/60" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Traditional Blue Flame Lore Box */}
        <div className="mt-16 glass-panel-amber p-6 md:p-8 rounded-2xl border border-amber/30 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-amber/20 flex items-center justify-center text-amber shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-widest text-amber font-bold">
                Cultural Anecdote & Proof Lore
              </span>
              <span className="text-[10px] bg-amber/20 text-amber px-2 py-0.5 rounded-full font-mono">
                Tradition Note
              </span>
            </div>
            <p className="text-sm text-mist leading-relaxed">
              In Minahasan folklore, high-proof Cap Tikus was traditionally tested by igniting a drop on a wooden saucer — a bright, pure <strong>blue flame</strong> signified a high-purity distillate free from water dilution. Today, modern hydrometers and laboratory testing ensure exact 45% ABV legal compliance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
