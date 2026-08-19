"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useSequenceLoader } from "@/hooks/useSequenceLoader";

export function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isReady, progress: loadProgress, getFrameImage } = useSequenceLoader();

  // Motion Scroll Progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [currentScrollProgress, setCurrentScrollProgress] = useState(0);

  // Sync scrollYProgress to local state for canvas redraw
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setCurrentScrollProgress(latest);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Compute frame rendering math:
  // Craft 001..300: 0.00 -> 0.42
  // Crossfade: 0.42 -> 0.48
  // Bottle 001..300: 0.48 -> 0.85
  // Hold Bottle 300: 0.85 -> 1.00
  const getRenderState = useCallback((progress: number) => {
    if (progress <= 0.42) {
      const norm = Math.max(0, Math.min(1, progress / 0.42));
      const frameIndex = Math.min(300, Math.max(1, Math.round(norm * 299) + 1));
      return { seqA: "craft" as const, frameA: frameIndex, seqB: null, frameB: 1, crossfade: 0 };
    } else if (progress > 0.42 && progress < 0.48) {
      const norm = (progress - 0.42) / 0.06;
      return { seqA: "craft" as const, frameA: 300, seqB: "bottle" as const, frameB: 1, crossfade: norm };
    } else if (progress >= 0.48 && progress <= 0.85) {
      const norm = Math.max(0, Math.min(1, (progress - 0.48) / 0.37));
      const frameIndex = Math.min(300, Math.max(1, Math.round(norm * 299) + 1));
      return { seqA: "bottle" as const, frameA: frameIndex, seqB: null, frameB: 1, crossfade: 0 };
    } else {
      // Hold last frame (frame 300 of bottle) for full completion
      return { seqA: "bottle" as const, frameA: 300, seqB: null, frameB: 1, crossfade: 0 };
    }
  }, []);

  // Draw image cover with seamless background blending & high quality smoothing
  const drawImageCover = (
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement | ImageBitmap,
    cw: number,
    ch: number,
    opacity: number = 1
  ) => {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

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

      // Deep volcanic background clear to match frame background exactly
      ctx.fillStyle = "#070908";
      ctx.fillRect(0, 0, width, height);

      const state = getRenderState(currentScrollProgress);
      const imgA = getFrameImage(state.seqA, state.frameA);

      if (imgA) {
        if (state.crossfade > 0 && state.seqB) {
          const imgB = getFrameImage(state.seqB, state.frameB);
          drawImageCover(ctx, imgA, width, height, 1 - state.crossfade);
          if (imgB) {
            drawImageCover(ctx, imgB, width, height, state.crossfade);
          }
        } else {
          drawImageCover(ctx, imgA, width, height, 1);
        }
      }

      // Radial vignette border overlay to eliminate hard edges
      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.35,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.75
      );
      gradient.addColorStop(0, "rgba(7, 9, 8, 0)");
      gradient.addColorStop(0.8, "rgba(7, 9, 8, 0.65)");
      gradient.addColorStop(1, "rgba(7, 9, 8, 0.95)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [currentScrollProgress, getFrameImage, getRenderState]);

  // Motion Transforms for 3D Zoom (Scale from background to foreground: small -> big)
  // Section 1: 0% to 18% (Centered Title)
  const opacity1 = useTransform(scrollYProgress, [0, 0.03, 0.12, 0.18], [1, 1, 1, 0]);
  const scale1 = useTransform(scrollYProgress, [0, 0.03, 0.12, 0.18], [0.85, 1, 1, 1.2]);

  // Section 2: 18% to 40% (Left Aligned Slogan 1)
  const opacity2 = useTransform(scrollYProgress, [0.18, 0.25, 0.35, 0.42], [0, 1, 1, 0]);
  const scale2 = useTransform(scrollYProgress, [0.18, 0.25, 0.35, 0.42], [0.55, 1, 1, 1.25]);

  // Section 3: 42% to 62% (Center Aligned Distillation Slogan 2)
  const opacity3 = useTransform(scrollYProgress, [0.42, 0.48, 0.58, 0.64], [0, 1, 1, 0]);
  const scale3 = useTransform(scrollYProgress, [0.42, 0.48, 0.58, 0.64], [0.55, 1, 1, 1.25]);

  // Section 4: 64% to 84% (Right Aligned Modern Heritage Slogan 3)
  const opacity4 = useTransform(scrollYProgress, [0.64, 0.70, 0.80, 0.86], [0, 1, 1, 0]);
  const scale4 = useTransform(scrollYProgress, [0.64, 0.70, 0.80, 0.86], [0.55, 1, 1, 1.25]);

  // Section 5: 85% to 100% (Centered CTA with Complete Bottle View)
  const opacity5 = useTransform(scrollYProgress, [0.85, 0.90, 1], [0, 1, 1]);
  const scale5 = useTransform(scrollYProgress, [0.85, 0.90, 1], [0.6, 1, 1]);

  return (
    <section
      id="origin"
      ref={containerRef}
      className="relative w-full h-[500vh] bg-ink select-none"
      aria-label="Pengalaman Scrollytelling Cap Tikus"
    >
      {/* Sticky Fullscreen Canvas Stage */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-full h-full block object-cover"
          aria-label="Canvas visual cerita Cap Tikus"
        />

        {/* Dynamic Warm Amber Transition Layer */}
        {currentScrollProgress >= 0.40 && currentScrollProgress <= 0.50 && (
          <div className="absolute inset-0 bg-gradient-to-r from-amber-muted/20 via-amber/15 to-amber-muted/20 pointer-events-none transition-opacity duration-300" />
        )}

        {/* Floating Story Text Overlays in Indonesian (No card background, 3D zoom scale from small to big) */}

        {/* 1. 0% Scroll: Main Title (Centered) */}
        <motion.div
          style={{ opacity: opacity1, scale: scale1 }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center pointer-events-none max-w-4xl mx-auto drop-shadow-[0_8px_32px_rgba(0,0,0,0.9)]"
        >
          <h1 className="font-serif text-5xl md:text-9xl font-bold tracking-tight text-mist leading-none">
            CAP TIKUS
          </h1>

          <p className="font-serif text-2xl md:text-4xl text-gradient-amber font-semibold mt-4 tracking-wide">
            Spirit Asli yang Lahir dari Tanah Minahasa.
          </p>

          <p className="mt-6 text-mist-muted max-w-xl text-sm md:text-base leading-relaxed font-sans font-light">
            Dari kanopi aren di hutan pegunungan vulkanik, melalui jemari penyadap tradisional, hingga proses penyulingan yang cermat.
          </p>
        </motion.div>

        {/* 2. 25% Scroll: Slogan 1 (Left Aligned, Indonesian) */}
        <motion.div
          style={{ opacity: opacity2, scale: scale2 }}
          className="absolute inset-0 z-20 flex items-center justify-start p-6 md:p-16 pointer-events-none max-w-7xl mx-auto w-full"
        >
          <div className="max-w-2xl pointer-events-auto drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)]">
            <div className="inline-flex items-center gap-2 text-amber text-xs font-mono uppercase tracking-[0.3em] mb-3 font-semibold">
              <span className="text-mist font-bold">01</span>
              <span>/</span>
              <span>KANOPI POHON AREN</span>
            </div>

            <h2 className="font-serif text-3xl md:text-6xl font-bold text-mist tracking-tight leading-[1.1] uppercase">
              DIPETIK SAAT FAJAR DI KABUT PEGUNUNGAN
            </h2>

            <p className="mt-4 text-sm md:text-lg text-mist-muted leading-relaxed font-sans font-light max-w-lg">
              Penyadap terampil memanjat pohon Aren liar di pagi hari untuk memanen nira Saguer segar yang kaya akan mineral tanah vulkanik.
            </p>

            <div className="mt-6 pt-4 border-t border-mist/20 flex items-center gap-2 text-xs font-mono text-amber">
              <span className="w-2 h-2 rounded-full bg-amber animate-ping" />
              <span className="uppercase tracking-[0.2em] text-[11px] font-semibold">
                PROSES PANEN NIRA PEGUNUNGAN
              </span>
            </div>
          </div>
        </motion.div>

        {/* 3. 50% Scroll: Slogan 2 (Center Aligned Distillation, Indonesian) */}
        <motion.div
          style={{ opacity: opacity3, scale: scale3 }}
          className="absolute inset-0 z-20 flex items-center justify-center p-6 text-center pointer-events-none max-w-4xl mx-auto w-full"
        >
          <div className="max-w-3xl pointer-events-auto drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)]">
            <div className="inline-flex items-center gap-2 text-amber font-mono text-xs uppercase tracking-[0.3em] mb-3 font-semibold">
              <span>BAB 02</span>
              <span>•</span>
              <span>PENYULINGAN TRADISIONAL</span>
            </div>

            <h2 className="font-serif text-3xl md:text-6xl md:leading-[1.15] font-bold text-mist tracking-tight uppercase">
              DARI NIRA HUTAN BERUBAH MENJADI SPIRIT MURNI
            </h2>

            <p className="mt-4 text-sm md:text-lg text-mist-muted leading-relaxed font-sans font-light max-w-xl mx-auto">
              Pemanasan perlahan dengan kayu bakar pada ketel tembaga tradisional mengubah hasil fermentasi alami menjadi tetesan spirit murni.
            </p>
          </div>
        </motion.div>

        {/* 4. 70% Scroll: Slogan 3 (Right Aligned Modern Heritage, Indonesian) */}
        <motion.div
          style={{ opacity: opacity4, scale: scale4 }}
          className="absolute inset-0 z-20 flex items-center justify-end p-6 md:p-16 pointer-events-none max-w-7xl mx-auto w-full"
        >
          <div className="max-w-2xl pointer-events-auto text-right drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)]">
            <div className="inline-flex items-center gap-2 text-amber text-xs font-mono uppercase tracking-[0.3em] mb-3 font-semibold">
              <span>03</span>
              <span>/</span>
              <span>WARISAN MODERN</span>
            </div>

            <h2 className="font-serif text-3xl md:text-6xl font-bold text-mist tracking-tight leading-[1.1] uppercase">
              TRADISI LELUHUR UNTUK MEJA MODERN
            </h2>

            <p className="mt-4 text-sm md:text-lg text-mist-muted leading-relaxed font-sans font-light max-w-lg ml-auto">
              Disaring ganda sesuai standar BPOM 45% ABV, menyajikan ritual Minahasa dengan kejelasan dan kemewahan modern.
            </p>
          </div>
        </motion.div>

        {/* 5. 85% - 100% Scroll: CTA & Complete Bottle View (Indonesian) */}
        <motion.div
          style={{ opacity: opacity5, scale: scale5 }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center pointer-events-none max-w-4xl mx-auto drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)]"
        >
          <div className="pointer-events-auto flex flex-col items-center">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-amber font-semibold">
              EKSPLORASI PRODUK
            </span>
            <h2 className="font-serif text-4xl md:text-7xl text-mist font-bold mt-3 tracking-tight uppercase">
              JELAJAHI CAP TIKUS 1978
            </h2>
            <p className="mt-4 text-mist-muted max-w-lg text-sm md:text-base leading-relaxed font-light">
              Nikmati keautentikan spirit nira aren pegunungan yang dibuat dengan rasa bangga dan transparansi hukum.
            </p>

            <a
              href="#collection"
              className="mt-8 group relative inline-flex items-center gap-3 py-4 px-8 rounded-full bg-amber hover:bg-amber-glow text-ink font-semibold text-xs uppercase tracking-[0.25em] transition-all duration-300 shadow-2xl hover:shadow-amber/30 hover:scale-105"
            >
              <span>Jelajahi Koleksi</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
