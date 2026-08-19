"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { SEQUENCE_CONFIGS, getFrameFileName } from "@/config/sequence";

type ImageContainer = HTMLImageElement | ImageBitmap;

export function useSequenceLoader() {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [errorCount, setErrorCount] = useState(0);

  // Cache: key = `${seqId}_${frameIndex}`
  const cacheRef = useRef<Map<string, ImageContainer>>(new Map());
  const loadingQueueRef = useRef<Set<string>>(new Set());

  const totalFrames =
    SEQUENCE_CONFIGS.craft.totalFrames + SEQUENCE_CONFIGS.bottle.totalFrames;

  const getFrameKey = (seqId: "craft" | "bottle", frameIndex: number) => {
    return `${seqId}_${frameIndex}`;
  };

  const getFrameUrl = (seqId: "craft" | "bottle", frameIndex: number) => {
    const config = SEQUENCE_CONFIGS[seqId];
    const fileName = getFrameFileName(config.filePrefix, frameIndex, config.extension);
    return `${config.basePath}/${fileName}`;
  };

  const loadSingleFrame = useCallback(
    async (seqId: "craft" | "bottle", frameIndex: number): Promise<ImageContainer | null> => {
      const key = getFrameKey(seqId, frameIndex);
      if (cacheRef.current.has(key)) {
        return cacheRef.current.get(key)!;
      }

      if (loadingQueueRef.current.has(key)) {
        return null;
      }

      loadingQueueRef.current.add(key);
      const url = getFrameUrl(seqId, frameIndex);

      try {
        if (typeof window !== "undefined" && "createImageBitmap" in window) {
          const res = await fetch(url);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const blob = await res.blob();
          const bitmap = await createImageBitmap(blob);
          cacheRef.current.set(key, bitmap);
          loadingQueueRef.current.delete(key);
          return bitmap;
        }
      } catch (err) {
        // Fallback to HTMLImageElement
      }

      return new Promise<ImageContainer | null>((resolve) => {
        const img = new Image();
        img.src = url;
        img.onload = () => {
          cacheRef.current.set(key, img);
          loadingQueueRef.current.delete(key);
          resolve(img);
        };
        img.onerror = () => {
          loadingQueueRef.current.delete(key);
          setErrorCount((prev) => prev + 1);
          resolve(null);
        };
      });
    },
    []
  );

  useEffect(() => {
    let isCancelled = false;

    async function preloadAllSequenceFrames() {
      // Create batch queue of all 300 craft and 300 bottle frames
      const tasks: Array<{ seqId: "craft" | "bottle"; index: number }> = [];

      // Prioritize craft frames 1..300 then bottle frames 1..300
      for (let i = 1; i <= 300; i++) {
        tasks.push({ seqId: "craft", index: i });
      }
      for (let i = 1; i <= 300; i++) {
        tasks.push({ seqId: "bottle", index: i });
      }

      const CONCURRENCY = 20; // Concurrent HTTP requests for ultra-fast load
      let loadedCount = 0;

      for (let i = 0; i < tasks.length; i += CONCURRENCY) {
        if (isCancelled) return;

        const batch = tasks.slice(i, i + CONCURRENCY);
        await Promise.all(
          batch.map(async (t) => {
            await loadSingleFrame(t.seqId, t.index);
            loadedCount++;
          })
        );

        const currentProgress = Math.min(100, Math.round((loadedCount / totalFrames) * 100));
        setProgress(currentProgress);

        // When critical initial frames are loaded (e.g. 25% or craft sequence ready), mark initial ready
        if (loadedCount >= 100 && !isReady) {
          setIsReady(true);
        }
      }

      if (!isCancelled) {
        setIsReady(true);
        setProgress(100);
      }
    }

    preloadAllSequenceFrames();

    return () => {
      isCancelled = true;
    };
  }, [loadSingleFrame, totalFrames, isReady]);

  const getFrameImage = useCallback(
    (seqId: "craft" | "bottle", frameIndex: number): ImageContainer | null => {
      const clamped = Math.max(1, Math.min(300, Math.round(frameIndex)));
      const key = getFrameKey(seqId, clamped);

      if (cacheRef.current.has(key)) {
        return cacheRef.current.get(key)!;
      }

      // Proactively trigger background load of target frame & neighbors
      loadSingleFrame(seqId, clamped);

      // Search nearest available frame in cache
      for (let offset = 1; offset <= 30; offset++) {
        const prevKey = getFrameKey(seqId, Math.max(1, clamped - offset));
        if (cacheRef.current.has(prevKey)) return cacheRef.current.get(prevKey)!;
        const nextKey = getFrameKey(seqId, Math.min(300, clamped + offset));
        if (cacheRef.current.has(nextKey)) return cacheRef.current.get(nextKey)!;
      }

      return null;
    },
    [loadSingleFrame]
  );

  return {
    progress,
    isReady,
    errorCount,
    getFrameImage,
    totalFrames,
    cachedCount: cacheRef.current.size,
  };
}
