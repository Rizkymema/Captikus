"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface PreloaderProps {
  progress: number;
  isReady: boolean;
}

export function Preloader({ progress, isReady }: PreloaderProps) {
  const showPreloader = progress < 85;

  return (
    <AnimatePresence>
      {showPreloader && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -60, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-50 bg-ink flex flex-col justify-between p-8 md:p-16 select-none"
        >
          {/* Header Watermark */}
          <div className="flex items-center justify-between text-xs font-mono tracking-[0.25em] text-mist-muted/60 uppercase">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
              Minahasa Spirit Story
            </span>
            <span>Awwwards Experience</span>
          </div>

          {/* Centered Brand Title & Counter */}
          <div className="flex flex-col items-center justify-center text-center my-auto">
            <div className="overflow-hidden mb-4">
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex items-center gap-2 text-amber text-xs font-mono uppercase tracking-[0.3em]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Craft & Distillation Sequence</span>
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="font-serif text-5xl md:text-8xl font-bold tracking-widest text-mist uppercase"
            >
              CAP TIKUS
            </motion.h1>

            <p className="font-sans text-sm md:text-base text-amber/80 uppercase tracking-[0.4em] mt-3 font-light">
              From Sap to Spirit — 1978
            </p>

            {/* Counter */}
            <div className="mt-12 flex flex-col items-center">
              <span className="font-mono text-6xl md:text-8xl font-light tracking-tighter text-mist">
                {Math.min(100, Math.max(0, Math.round(progress)))}
                <span className="text-amber text-4xl md:text-6xl">%</span>
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-mist-muted/70 mt-2">
                Preloading WebP Frames
              </span>
            </div>
          </div>

          {/* Progress Bar Footer */}
          <div className="w-full space-y-3">
            <div className="w-full h-1 bg-ink-light rounded-full overflow-hidden border border-line/30">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-muted via-amber to-amber-glow"
                initial={{ width: "0%" }}
                animate={{ width: `${Math.max(4, progress)}%` }}
                transition={{ ease: "easeOut", duration: 0.3 }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-mono text-mist-muted/50 uppercase tracking-widest">
              <span>Highland Palm Forest</span>
              <span>Distillation Sequence</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
