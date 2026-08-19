export interface SequenceConfig {
  id: 'craft' | 'bottle';
  name: string;
  totalFrames: number;
  basePath: string;
  filePrefix: string;
  extension: string;
  scrollStart: number; // 0 to 1 progress
  scrollEnd: number;   // 0 to 1 progress
}

export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  scrollStart: number;
  scrollEnd: number;
  sequenceId: 'craft' | 'bottle' | 'transition';
}

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  abv: string;
  volume: string;
  tastingNotes: {
    nose: string;
    palate: string;
    finish: string;
  };
  servingSuggestion: string;
  pairingNotes: string;
  availability: 'Available' | 'Limited Batch' | 'Pending Verification';
  imagePlaceholder: string;
  description: string;
  verified: boolean;
}

export interface CraftStage {
  step: string;
  title: string;
  localName?: string;
  subtitle: string;
  description: string;
  details: string[];
  icon: string;
}

export interface TrustItem {
  title: string;
  category: 'Heritage' | 'Product Fact' | 'Compliance & Legal' | 'Distillery';
  description: string;
  verified: boolean;
  tag: string;
}
