/**
 * Centralized KERN SYS_01 media manifest.
 * Swap `currentSrc` for your final studio renders/photography when ready:
 * every slot preserves its exact aspect ratio and crop across breakpoints.
 */

export interface AssetSlot {
  id: string;
  currentSrc: string;
  targetFilename: string;
  aspectRatio: string;
  recommendedSize: string;
  lightingNote: string;
}

export const ASSET_MANIFEST: Record<string, AssetSlot> = {
  hero: {
    id: "hero",
    currentSrc: "/images/hero_headphone_mockup.png",
    targetFilename: "/images/hero_headphone_mockup.png",
    aspectRatio: "1317:1194 (transparent PNG)",
    recommendedSize: "1317×1194",
    lightingNote: "Isolated gunmetal / Obsidian Slate 3/4 headphone render with transparent background.",
  },
  heroBubbles: {
    id: "heroBubbles",
    currentSrc: "/images/bubbles_mockup.png",
    targetFilename: "/images/bubbles_mockup.png",
    aspectRatio: "4:3 (transparent PNG)",
    recommendedSize: "2304×1728",
    lightingNote: "Isolated 3-bubble liquid-glass cluster, composited with mix-blend-screen.",
  },
  chassisMacro: {
    id: "chassisMacro",
    currentSrc: "/images/macro/macro-chassis-rim.svg",
    targetFilename: "/assets/chassis-macro.jpg",
    aspectRatio: "5:4",
    recommendedSize: "1600×1280",
    lightingNote: "Extreme side-lit macro of milled aluminum chassis, hinge bevel, and copper pivot.",
  },
  carousel01: {
    id: "carousel01",
    currentSrc: "/images/cards/card-01.svg",
    targetFilename: "/assets/carousel-01.jpg",
    aspectRatio: "3:4",
    recommendedSize: "1080×1440",
    lightingNote: "Mastering engineer portrait wearing KERN SYS_01, slate/teal key light.",
  },
  carousel02: {
    id: "carousel02",
    currentSrc: "/images/cards/card-02.svg",
    targetFilename: "/assets/carousel-02.jpg",
    aspectRatio: "3:4",
    recommendedSize: "1080×1440",
    lightingNote: "Architectural transit commuter, diagonal cool window beam.",
  },
  carousel03: {
    id: "carousel03",
    currentSrc: "/images/cards/card-03.svg",
    targetFilename: "/assets/carousel-03.jpg",
    aspectRatio: "3:4",
    recommendedSize: "1080×1440",
    lightingNote: "Studio console desk rig with overhead spotlight on headphones.",
  },
  carousel04: {
    id: "carousel04",
    currentSrc: "/images/cards/card-04.svg",
    targetFilename: "/assets/carousel-04.jpg",
    aspectRatio: "3:4",
    recommendedSize: "1080×1440",
    lightingNote: "Center peak card: sunlit pine/eucalyptus architectural space.",
  },
  carousel05: {
    id: "carousel05",
    currentSrc: "/images/cards/card-05.svg",
    targetFilename: "/assets/carousel-05.jpg",
    aspectRatio: "3:4",
    recommendedSize: "1080×1440",
    lightingNote: "Brushed aluminium pivot hinge and copper detent macro.",
  },
  carousel06: {
    id: "carousel06",
    currentSrc: "/images/cards/card-06.svg",
    targetFilename: "/assets/carousel-06.jpg",
    aspectRatio: "3:4",
    recommendedSize: "1080×1440",
    lightingNote: "Vocal booth session with condenser mic and rim-lit earcup.",
  },
  carousel07: {
    id: "carousel07",
    currentSrc: "/images/cards/card-07.svg",
    targetFilename: "/assets/carousel-07.jpg",
    aspectRatio: "3:4",
    recommendedSize: "1080×1440",
    lightingNote: "Molded hard carry case with coiled braided OFC cable.",
  },
  finishObsidian: {
    id: "finishObsidian",
    currentSrc: "/images/hero_headphone_mockup.png",
    targetFilename: "/images/hero_headphone_mockup.png",
    aspectRatio: "1317:1194 (transparent PNG)",
    recommendedSize: "1317×1194",
    lightingNote: "Isolated three-quarter Obsidian Slate headphone render.",
  },
  headphoneCloseup: {
    id: "headphoneCloseup",
    currentSrc: "/images/headphone_closeup_mockup.png",
    targetFilename: "/images/headphone_closeup_mockup.png",
    aspectRatio: "Close-up studio render",
    recommendedSize: "Original source resolution",
    lightingNote: "Obsidian Slate earcup grille and hinge close-up.",
  },
  headphoneExploded: {
    id: "headphoneExploded",
    currentSrc: "/images/headphone_explode_mockup.png",
    targetFilename: "/images/headphone_explode_mockup.png",
    aspectRatio: "1410:1057",
    recommendedSize: "1410×1057",
    lightingNote: "Horizontal exploded Obsidian Slate earcup assembly.",
  },
  finishSilver: {
    id: "finishSilver",
    currentSrc: "/images/headphone_anodized_silver_mockup.png",
    targetFilename: "/images/headphone_anodized_silver_mockup.png",
    aspectRatio: "1342:1172 (transparent PNG)",
    recommendedSize: "1342×1172",
    lightingNote: "Isolated three-quarter Anodized Silver headphone render.",
  },
  finishPine: {
    id: "finishPine",
    currentSrc: "/images/headphone_titanium_pine_mockup.png",
    targetFilename: "/images/headphone_titanium_pine_mockup.png",
    aspectRatio: "1672:941 (transparent PNG)",
    recommendedSize: "1672×941",
    lightingNote: "Isolated three-quarter Pine Titanium headphone render.",
  },
  bentoWeave: {
    id: "bentoWeave",
    currentSrc: "/images/macro/macro-weave.svg",
    targetFilename: "/assets/bento-weave.jpg",
    aspectRatio: "4:3",
    recommendedSize: "1200×900",
    lightingNote: "Hydrophobic micro-woven acoustic textile macro with crisp grain.",
  },
  footerDunes: {
    id: "footerDunes",
    currentSrc: "/images/Footer%20kern.png",
    targetFilename: "/images/Footer kern.png",
    aspectRatio: "1918:820",
    recommendedSize: "1918×820",
    lightingNote: "Clean text-free ribbed dune landscape with left studio pavilion and right concrete acoustic portal.",
  },
};
