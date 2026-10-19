"use client";

import { useEffect, useRef, useCallback } from "react";
import { SEQUENCE_CONFIGS } from "@/config/sequence";

interface SequenceCanvasProps {
  scrollProgress: number; // 0 to 1
  getFrameImage: (seqId: "craft" | "bottle", frameIndex: number) => HTMLImageElement | ImageBitmap | null;
  isLoading: boolean;
  loadingProgress: number;
}

export function SequenceCanvas({
  scrollProgress,
  getFrameImage,
  isLoading,
  loadingProgress,
}: SequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Helper to compute frame index and sequence crossfade parameters based on scroll progress
  const getRenderState = useCallback((progress: number) => {
    // craft range: 0.0 to 0.48
    // transition range: 0.48 to 0.54
    // bottle range: 0.54 to 1.0

    if (progress <= 0.48) {
      const norm = Math.max(0, Math.min(1, progress / 0.48));
      const frameIndex = Math.min(300, Math.max(1, Math.round(norm * 299) + 1));
      return {
        seqA: "craft" as const,
        frameA: frameIndex,
        seqB: null,
        frameB: 1,
        crossfade: 0,
      };
    } else if (progress > 0.48 && progress < 0.54) {
      const norm = (progress - 0.48) / 0.06; // 0 to 1 during transition
      return {
        seqA: "craft" as const,
        frameA: 300,
        seqB: "bottle" as const,
        frameB: 1,
        crossfade: norm,
      };
    } else {
      const norm = Math.max(0, Math.min(1, (progress - 0.54) / 0.46));
      const frameIndex = Math.min(300, Math.max(1, Math.round(norm * 299) + 1));
      return {
        seqA: "bottle" as const,
        frameA: frameIndex,
        seqB: null,
        frameB: 1,
        crossfade: 0,
      };
    }
  }, []);

  // Cover image drawing math onto canvas
  const drawImageCover = (
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement | ImageBitmap,
    cw: number,
    ch: number,
    opacity: number = 1
  ) => {
    ctx.save();
    ctx.globalAlpha = opacity;

    const imgW = img.width;
    const imgH = img.height;
    const imgRatio = imgW / imgH;
    const canvasRatio = cw / ch;

    let renderW: number;
    let renderH: number;
    let offsetX: number;
    let offsetY: number;

    if (canvasRatio > imgRatio) {
      renderW = cw;
      renderH = cw / imgRatio;
      offsetX = 0;
      offsetY = (ch - renderH) / 2;
    } else {
      renderH = ch;
      renderW = ch * imgRatio;
      offsetX = (cw - renderW) / 2;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
    ctx.restore();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animId: number;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.parentElement?.clientWidth || window.innerWidth;
      const height = canvas.parentElement?.clientHeight || window.innerHeight;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Background clear
      ctx.fillStyle = "#0a0c0b";
      ctx.fillRect(0, 0, width, height);

      const state = getRenderState(scrollProgress);
      const imgA = getFrameImage(state.seqA, state.frameA);

      if (imgA) {
        if (state.crossfade > 0 && state.seqB) {
          // Crossfade transition state
          const imgB = getFrameImage(state.seqB, state.frameB);
          drawImageCover(ctx, imgA, width, height, 1 - state.crossfade);
          if (imgB) {
            drawImageCover(ctx, imgB, width, height, state.crossfade);
          }
        } else {
          drawImageCover(ctx, imgA, width, height, 1);
        }
      }

      // Dark edge vignette to blend seamlessly with surrounding page sections
      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.3,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.7
      );
      gradient.addColorStop(0, "rgba(10, 12, 11, 0)");
      gradient.addColorStop(1, "rgba(10, 12, 11, 0.75)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [scrollProgress, getFrameImage, getRenderState]);

  return (
    <div className="relative w-full h-full bg-ink overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full block object-cover"
        aria-label="Cap Tikus visual story canvas"
      />

      {/* Warm Amber Atmospheric Layer on Transition */}
      {scrollProgress >= 0.46 && scrollProgress <= 0.56 && (
        <div className="absolute inset-0 bg-gradient-to-r from-amber-muted/20 via-amber/15 to-amber-muted/20 pointer-events-none transition-opacity duration-300" />
      )}

      {/* Loading overlay indicator during initial frame preload */}
      {isLoading && loadingProgress < 30 && (
        <div className="absolute inset-0 z-20 bg-ink/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
          <div className="w-12 h-12 rounded-full border-2 border-amber/20 border-t-amber animate-spin mb-4" />
          <span className="font-serif text-lg tracking-widest text-mist font-semibold">
            CAP TIKUS
          </span>
          <span className="text-xs font-mono text-amber mt-2 uppercase tracking-widest">
            Loading Craft Frames ({loadingProgress}%)
          </span>
        </div>
      )}
    </div>
  );
}
