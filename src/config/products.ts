import { ProductItem } from "@/types";

export const PRODUCTS: ProductItem[] = [
  {
    id: "cap-tikus-original",
    name: "Cap Tikus 1978 Original",
    tagline: "The Benchmark Minahasan Spirit",
    category: "Highland Aren Spirit",
    abv: "45% ABV",
    volume: "500 ml",
    tastingNotes: {
      nose: "Warm palm nectar, subtle smoked wood, volcanic flora, and raw cane undertones.",
      palate: "Crisp and immediate heat balancing subtle natural sweetness, herbal earthy depth, and clean minerality.",
      finish: "Long, dry, comforting warmth with lingering notes of roasted palm sugar and native forest herbs.",
    },
    servingSuggestion: "Serve neat in a heavy tumbler, lightly chilled, or over a large crystal ice sphere.",
    pairingNotes: "Complements rich Minahasan dishes like Pork/Beef Brenebon, Ayam Woku Belanga, and spicy sambal dabu-dabu.",
    availability: "Available",
    imagePlaceholder: "/sequence/bottle/ezgif-frame-280.webp",
    description:
      "Crafted from 100% natural saguer sap collected in the highlands of South Minahasa. Distilled using traditional copper and bamboo stills, refined to modern legal purity standards while retaining its distinctive heritage character.",
    verified: true,
  },
  {
    id: "cap-tikus-coffee-infusion",
    name: "Cap Tikus Coffee Infusion",
    tagline: "Highland Botanical Collaboration",
    category: "Craft Botanical Variant",
    abv: "35% ABV (Pending)",
    volume: "500 ml",
    tastingNotes: {
      nose: "Dark roasted Kotamobagu Arabica beans, dark cocoa, toasted palm sugar.",
      palate: "Rich espresso body softened by natural palm distillate, smooth velvety mouthfeel.",
      finish: "Bittersweet chocolate finish with lingering roasted bean warmth.",
    },
    servingSuggestion: "Chilled digestif, espresso martini base, or stirred over ice with a orange peel twist.",
    pairingNotes: "Pairs elegantly with dark chocolate desserts, klappertaart, or night digestif pairings.",
    availability: "Pending Verification",
    imagePlaceholder: "/sequence/craft/ezgif-frame-150.webp",
    description:
      "A modern exploration infusing small-batch Cap Tikus spirit with single-origin roasted coffee beans from North Sulawesi highlands. Content details subject to official batch release verification.",
    verified: false,
  },
];
