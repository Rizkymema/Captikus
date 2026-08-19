"use client";

import { motion } from "framer-motion";

interface StoryProgressProps {
  scrollProgress: number;
}

export function StoryProgress({ scrollProgress }: StoryProgressProps) {
  const isCraftPhase = scrollProgress <= 0.48;
  const isTransitionPhase = scrollProgress > 0.48 && scrollProgress < 0.54;

  const currentPhaseLabel = isCraftPhase
    ? "01 / CRAFT"
    : isTransitionPhase
    ? "TRANSITION"
    : "02 / SPIRIT";

  return (
    <div className="absolute bottom-8 left-6 right-6 md:left-12 md:right-12 z-20 pointer-events-none flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-mist-muted">
      {/* Phase Label & Progress percentage */}
      <div className="flex items-center gap-4 bg-ink/80 backdrop-blur-md px-4 py-2 rounded-full border border-line">
        <span className="text-amber font-semibold tracking-widest">{currentPhaseLabel}</span>
        <span className="w-1 h-1 rounded-full bg-mist/30" />
        <span className="tracking-wider">{Math.round(scrollProgress * 100)}% EXPLORED</span>
      </div>

      {/* Progress Bar Line */}
      <div className="w-full max-w-xs h-1 bg-ink-light rounded-full overflow-hidden border border-line/40">
        <motion.div
          className="h-full bg-gradient-to-r from-amber-muted via-amber to-amber-glow"
          style={{ width: `${Math.max(2, scrollProgress * 100)}%` }}
        />
      </div>

      {/* Scroll Down Hint */}
      <div className="hidden md:flex items-center gap-2 bg-ink/80 backdrop-blur-md px-4 py-2 rounded-full border border-line">
        <span className="uppercase tracking-widest text-[10px]">SCROLL TO DISCOVER</span>
        <div className="w-2 h-3 rounded-full border border-amber/60 flex justify-center items-start p-0.5">
          <div className="w-1 h-1 bg-amber rounded-full animate-bounce" />
        </div>
      </div>
    </div>
  );
}
