"use client";

import { motion } from "framer-motion";
import { STORY_CHAPTERS } from "@/config/sequence";

interface SequenceTextOverlayProps {
  scrollProgress: number;
}

export function SequenceTextOverlay({ scrollProgress }: SequenceTextOverlayProps) {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center p-6 md:p-16">
      {STORY_CHAPTERS.map((chapter) => {
        const isActive =
          scrollProgress >= chapter.scrollStart && scrollProgress <= chapter.scrollEnd;

        if (!isActive) return null;

        // Calculate opacity fade in/out near chapter boundaries
        const range = chapter.scrollEnd - chapter.scrollStart;
        const currentInChapter = scrollProgress - chapter.scrollStart;
        const progressInChapter = currentInChapter / range;

        let fadeOpacity = 1;
        if (progressInChapter < 0.2) {
          fadeOpacity = progressInChapter / 0.2;
        } else if (progressInChapter > 0.8) {
          fadeOpacity = (1 - progressInChapter) / 0.2;
        }

        const isRightAligned = chapter.id === "hands" || chapter.id === "expression";
        const isCenterAligned = chapter.id === "transition";

        return (
          <div
            key={chapter.id}
            className={`w-full max-w-7xl flex ${
              isCenterAligned
                ? "justify-center text-center"
                : isRightAligned
                ? "justify-end text-right"
                : "justify-start text-left"
            }`}
            style={{ opacity: Math.max(0, Math.min(1, fadeOpacity)) }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`max-w-xl pointer-events-auto glass-panel p-8 md:p-10 rounded-2xl border border-line shadow-2xl backdrop-blur-xl ${
                isCenterAligned ? "glass-panel-amber border-amber/30 max-w-2xl" : ""
              }`}
            >
              {/* Chapter Badge */}
              <div
                className={`inline-flex items-center gap-2 mb-3 text-xs font-mono uppercase tracking-[0.25em] ${
                  isCenterAligned ? "text-amber" : "text-amber"
                }`}
              >
                <span className="font-bold">{chapter.number}</span>
                <span>/</span>
                <span>{chapter.subtitle}</span>
              </div>

              {/* Title */}
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-mist tracking-tight leading-tight">
                {chapter.title}
              </h2>

              {/* Description */}
              <p className="mt-4 text-sm md:text-base text-mist-muted leading-relaxed">
                {chapter.description}
              </p>

              {/* Decorative detail accent */}
              <div
                className={`mt-6 pt-4 border-t border-line/40 flex items-center gap-3 text-xs text-amber/80 ${
                  isCenterAligned ? "justify-center" : isRightAligned ? "justify-end" : "justify-start"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
                <span className="uppercase tracking-widest font-mono text-[11px]">
                  Cap Tikus Heritage Scrollytelling
                </span>
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
