"use client";

import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useSequenceLoader } from "@/hooks/useSequenceLoader";
import { SequenceCanvas } from "./SequenceCanvas";
import { SequenceTextOverlay } from "./SequenceTextOverlay";
import { StoryProgress } from "./StoryProgress";

export function SequenceStory() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollProgress = useScrollProgress(containerRef);
  const { isReady, progress: loadingProgress, getFrameImage } = useSequenceLoader();

  return (
    <section
      id="origin"
      ref={containerRef}
      className="relative w-full h-[550vh] bg-ink"
      aria-label="Cap Tikus Scrollytelling Experience"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        {/* Dual Canvas Renderer */}
        <SequenceCanvas
          scrollProgress={scrollProgress}
          getFrameImage={getFrameImage}
          isLoading={!isReady}
          loadingProgress={loadingProgress}
        />

        {/* Dynamic Story Text Overlays */}
        <SequenceTextOverlay scrollProgress={scrollProgress} />

        {/* Progress Bar & Phase Indicator */}
        <StoryProgress scrollProgress={scrollProgress} />
      </div>
    </section>
  );
}
