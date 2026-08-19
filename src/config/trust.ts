import { TrustItem } from "@/types";

export const TRUST_ITEMS: TrustItem[] = [
  {
    title: "Minahasan Cultural Heritage",
    category: "Heritage",
    description:
      "Cap Tikus is an iconic traditional palm spirit woven into Minahasan communal rituals, agricultural heritage, and hospitality since the 19th century.",
    verified: true,
    tag: "Cultural Tradition",
  },
  {
    title: "100% Aren Sap (Saguer Origin)",
    category: "Distillery",
    description:
      "Distilled exclusively from fresh fermented sap of the Arenga pinnata palm, harvested manually by local farmers without synthetic additive blends.",
    verified: true,
    tag: "Authentic Ingredient",
  },
  {
    title: "BPOM & Excise Standardization",
    category: "Compliance & Legal",
    description:
      "Modern bottled expressions distributed through authorized channels comply with Indonesian BPOM food safety and official customs excise duty stamps.",
    verified: true,
    tag: "Official Distribution",
  },
  {
    title: "Legal Manufacturer & Batch Verification",
    category: "Product Fact",
    description:
      "Specific alcohol percentage (ABV), BPOM registration number, and distillery facility details vary by brand owner. Always verify physical bottle excise stamps.",
    verified: false,
    tag: "Verification Pending",
  },
];
