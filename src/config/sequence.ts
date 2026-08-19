import { SequenceConfig, StoryChapter } from "@/types";

export const SEQUENCE_CONFIGS: Record<'craft' | 'bottle', SequenceConfig> = {
  craft: {
    id: "craft",
    name: "The Craft & Origin",
    totalFrames: 300,
    basePath: "/sequence/craft",
    filePrefix: "ezgif-frame-",
    extension: ".webp",
    scrollStart: 0.0,
    scrollEnd: 0.48,
  },
  bottle: {
    id: "bottle",
    name: "The Spirit & Expression",
    totalFrames: 300,
    basePath: "/sequence/bottle",
    filePrefix: "ezgif-frame-",
    extension: ".webp",
    scrollStart: 0.54,
    scrollEnd: 1.0,
  },
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "origin",
    number: "01",
    title: "THE ORIGIN",
    subtitle: "Highlands of Minahasa",
    description:
      "In the mist-shrouded volcanic hills of North Sulawesi, the story begins with the wild Aren palm — a tree rooted deep in ancestral soil.",
    scrollStart: 0.02,
    scrollEnd: 0.22,
    sequenceId: "craft",
  },
  {
    id: "hands",
    number: "02",
    title: "THE HANDS",
    subtitle: "Patience & Sacred Craft",
    description:
      "Every drop of saguer is harvested by skilled tappers climbing high into the canopy at dawn, preserving a living rhythm of patience and respect.",
    scrollStart: 0.22,
    scrollEnd: 0.44,
    sequenceId: "craft",
  },
  {
    id: "transition",
    number: "03",
    title: "THE DISTILLATION",
    subtitle: "The Change of State",
    description:
      "What begins in the forest canopy transforms through slow heat and condensation. From sweet sap to pure spirit.",
    scrollStart: 0.46,
    scrollEnd: 0.56,
    sequenceId: "transition",
  },
  {
    id: "spirit",
    number: "04",
    title: "THE SPIRIT",
    subtitle: "Purity & Character",
    description:
      "Condensed drop by drop, Cap Tikus preserves the high-proof clarity and warm botanical complexity born of volcanic mineral water and palm nectar.",
    scrollStart: 0.58,
    scrollEnd: 0.78,
    sequenceId: "bottle",
  },
  {
    id: "expression",
    number: "05",
    title: "MODERN EXPRESSION",
    subtitle: "Heritage Meets Hospitality",
    description:
      "A centuries-old tradition bottled with modern clarity. An authentic Indonesian spirit celebrated on contemporary tables.",
    scrollStart: 0.78,
    scrollEnd: 0.98,
    sequenceId: "bottle",
  },
];

/**
 * Format frame index with 3-digit zero padding (e.g., 1 -> "001")
 */
export function getFrameFileName(prefix: string, index: number, ext: string): string {
  const padded = String(index).padStart(3, "0");
  return `${prefix}${padded}${ext}`;
}
