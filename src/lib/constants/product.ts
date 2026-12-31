import { ASSET_MANIFEST } from "@/data/assets";

export type FinishId = "obsidian" | "silver" | "pine";

export interface ProductFinish {
  id: FinishId;
  name: string;
  shortCode: string;
  code: string;
  alloy: string;
  coating: string;
  weightDelta: string;
  description: string;
  swatchHex: string;
  swatchRimHex: string;
  softboxGlow: string;
  image: string;
  macroThumb: string;
  alt: string;
}

export interface SwissMetric {
  id: string;
  numeral: string;
  unit: string;
  pillar: string;
  detail: string;
  isPlaceholder?: boolean;
}

export interface ShowcaseCardItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  pill: string;
  image: string;
  alt: string;
}

export interface SpecMatrixRow {
  label: string;
  value: string;
}

export const PRODUCT_ASSETS = {
  heroThreeQuarter: ASSET_MANIFEST.hero.currentSrc,
  macroChassisRim: ASSET_MANIFEST.chassisMacro.currentSrc,
  macroWeave: ASSET_MANIFEST.bentoWeave.currentSrc,
  finaleArch: ASSET_MANIFEST.closingArc.currentSrc,
} as const;

export const NAV_LINKS = [
  { label: "ACOUSTICS", href: "#editorial-stats", chapterId: "editorial-stats" },
  { label: "ARCHIVE", href: "#carousel", chapterId: "carousel" },
  { label: "FINISH", href: "#expression", chapterId: "expression" },
  { label: "SPECS", href: "#bento-specs", chapterId: "bento-specs" },
] as const;

/* Unique Section 2 metrics — zero overlap with Section 5 Bento hero figures */
export const SWISS_INDEX_METRICS: SwissMetric[] = [
  {
    id: "driver",
    numeral: "40",
    unit: "MM",
    pillar: "ACOUSTICS",
    detail: "Beryllium-coated dynamic transducer",
    isPlaceholder: true,
  },
  {
    id: "mass",
    numeral: "265",
    unit: "G",
    pillar: "CHASSIS",
    detail: "CNC-milled 6061-T6 aluminium frame",
    isPlaceholder: true,
  },
  {
    id: "anc",
    numeral: "−45",
    unit: "DB",
    pillar: "ISOLATION",
    detail: "Six-mic hybrid adaptive cancellation",
    isPlaceholder: true,
  },
  {
    id: "dac",
    numeral: "192",
    unit: "KHZ",
    pillar: "SIGNAL",
    detail: "24-bit lossless internal USB-C DAC",
    isPlaceholder: true,
  },
];

/* 7 distinct vertical portrait cards for symmetrical MUSE carousel */
export const SHOWCASE_CARDS: ShowcaseCardItem[] = [
  {
    id: "mastering",
    index: "01 / 07",
    title: "MASTERING",
    subtitle: "CONTROL ROOM B · REFERENCE",
    pill: "STUDIO · -45DB",
    image: ASSET_MANIFEST.carousel01.currentSrc,
    alt: "Sound engineer wearing KERN 01 in a rim-lit mastering room",
  },
  {
    id: "transit",
    index: "02 / 07",
    title: "TRANSIT",
    subtitle: "NIGHT RAIL · ADAPTIVE ANC",
    pill: "TRANSIT · ANC",
    image: ASSET_MANIFEST.carousel02.currentSrc,
    alt: "Commuter wearing KERN 01 framed by architectural transit light",
  },
  {
    id: "night-studio",
    index: "03 / 07",
    title: "NIGHT STUDIO",
    subtitle: "CONCRETE DESK · LOSSLESS",
    pill: "WIRED · 0.02MS",
    image: ASSET_MANIFEST.carousel03.currentSrc,
    alt: "KERN 01 resting beside analog console faders in studio spotlight",
  },
  {
    id: "deep-focus",
    index: "04 / 07",
    title: "DEEP FOCUS",
    subtitle: "ATELIER · ZERO BLEED",
    pill: "ENDURANCE · 48H",
    image: ASSET_MANIFEST.carousel04.currentSrc,
    alt: "Editorial listener scene in a sunlit architectural interior",
  },
  {
    id: "reference",
    index: "05 / 07",
    title: "REFERENCE",
    subtitle: "6061-T6 · DAMPED DETENT",
    pill: "CHASSIS · CNC",
    image: ASSET_MANIFEST.carousel05.currentSrc,
    alt: "High-contrast macro of brushed aluminium yoke and copper pivot",
  },
  {
    id: "silence",
    index: "06 / 07",
    title: "SILENCE",
    subtitle: "SESSION 04 · CLOSED SEAL",
    pill: "ISOLATION · SEAL",
    image: ASSET_MANIFEST.carousel06.currentSrc,
    alt: "Vocalist wearing KERN 01 in front of a studio condenser mic",
  },
  {
    id: "field-work",
    index: "07 / 07",
    title: "FIELD WORK",
    subtitle: "BRAIDED OFC · HARD CASE",
    pill: "RIG · PORTABLE",
    image: ASSET_MANIFEST.carousel07.currentSrc,
    alt: "Tactile molded carry shell and coiled braided audio cable",
  },
];

export const PRODUCT_FINISHES: ProductFinish[] = [
  {
    id: "obsidian",
    name: "OBSIDIAN SLATE",
    shortCode: "OBS_SL",
    code: "KERN_01 // OBS_SL",
    alloy: "6061-T6 Bead-Blasted Al",
    coating: "Type-III Hard Anodize",
    weightDelta: "265G BASE",
    description:
      "Deep slate anodization engineered for minimal glare and scratch-resistant studio duty.",
    swatchHex: "#1A2329",
    swatchRimHex: "#687C83",
    softboxGlow: "rgba(36, 70, 83, 0.6)",
    image: ASSET_MANIFEST.finishObsidian.currentSrc,
    macroThumb: ASSET_MANIFEST.chassisMacro.currentSrc,
    alt: "KERN 01 in Obsidian Slate studio finish",
  },
  {
    id: "silver",
    name: "ANODIZED SILVER",
    shortCode: "AN_SLV",
    code: "KERN_01 // AN_SLV",
    alloy: "Brushed Titanium Yoke",
    coating: "Micro-Bead Passivation",
    weightDelta: "262G (-3G)",
    description:
      "Raw metallic finish with directional brushing, ice-silver highlights, and copper-indexed pivots.",
    swatchHex: "#9BA7AC",
    swatchRimHex: "#EEF4F6",
    softboxGlow: "rgba(162, 178, 182, 0.38)",
    image: ASSET_MANIFEST.finishSilver.currentSrc,
    macroThumb: "/images/macro/macro-mesh.svg",
    alt: "KERN 01 in Anodized Silver studio finish",
  },
  {
    id: "pine",
    name: "PINE TITANIUM",
    shortCode: "PN_TI",
    code: "KERN_01 // PN_TI",
    alloy: "PVD Forest Alloy Shell",
    coating: "Satin Ceramic-Polymer",
    weightDelta: "268G (+3G)",
    description:
      "Muted pine-green mineral PVD finish paired with cool mist woven acoustic mesh.",
    swatchHex: "#29483F",
    swatchRimHex: "#657C75",
    softboxGlow: "rgba(69, 102, 93, 0.52)",
    image: ASSET_MANIFEST.finishPine.currentSrc,
    macroThumb: ASSET_MANIFEST.bentoWeave.currentSrc,
    alt: "KERN 01 in Pine Titanium studio finish",
  },
];

/* 2-column Precision Specs Matrix (8 clean readable rows) */
export const PRECISION_SPECS: SpecMatrixRow[] = [
  { label: "IMPEDANCE", value: "32 Ω PASSIVE" },
  { label: "THD", value: "< 0.08% @ 1KHZ" },
  { label: "SENSITIVITY", value: "108 DB / MW" },
  { label: "CODEC", value: "LDAC / APTX LOSSLESS" },
  { label: "DRIVERS", value: "40MM BERYLLIUM-COATED" },
  { label: "FRAME", value: "CNC 6061-T6 AL" },
  { label: "WEIGHT", value: "265G BALANCED" },
  { label: "CHARGING", value: "USB-C PD · 15M = 6H" },
];

export const TRUST_STRIP_ITEMS = [
  "Modular Magnetic Cushions",
  "3-Year Hardware Warranty",
  "Studio Calibration Certificate",
  "Molded Flight Hard Case",
] as const;

export const FOOTER_COLUMNS = [
  {
    heading: "PRODUCT",
    links: [
      { label: "Overview", href: "#hero" },
      { label: "Finishes", href: "#expression" },
      { label: "Specs", href: "#bento-specs" },
      { label: "Archive", href: "#carousel" },
      { label: "Pre-order", href: "#expression" },
    ],
  },
  {
    heading: "ENGINEERING",
    links: [
      { label: "Acoustic Lab", href: "#editorial-stats" },
      { label: "Calibration", href: "#editorial-stats" },
      { label: "Firmware", href: "#bento-specs" },
      { label: "Systems", href: "#bento-specs" },
      { label: "Research", href: "#carousel" },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      { label: "About KERN", href: "#editorial-stats" },
      { label: "Careers", href: "#footer" },
      { label: "Press Kit", href: "#finale" },
      { label: "Contact", href: "#footer" },
    ],
  },
  {
    heading: "LEGAL",
    links: [
      { label: "Privacy Policy", href: "#footer" },
      { label: "Terms of Service", href: "#footer" },
      { label: "EULA", href: "#footer" },
      { label: "Cookie Settings", href: "#footer" },
    ],
  },
] as const;
