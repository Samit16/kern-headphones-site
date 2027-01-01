import { ASSET_MANIFEST } from "@/data/assets";

export type FinishId = "obsidian" | "silver" | "pine";

export interface ProductFinish {
  id: FinishId;
  name: string;
  shortCode: string;
  metaCode: string;
  code: string;
  alloy: string;
  coating: string;
  weightDelta: string;
  description: string;
  finishValue: string;
  materialSubtitle: string;
  swatchHex: string;
  swatchRimHex: string;
  softboxGlow: string;
  image: string;
  viewerScale: number;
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
  title: string;
  pill: string;
  caption: string;
  image: string;
  alt: string;
  stage: "slate" | "teal" | "pine" | "silver" | "navy";
  cropScale?: number;
  focalPoint?: readonly [number, number];
}

export interface SpecMatrixRow {
  label: string;
  value: string;
}

export const PRODUCT_ASSETS = {
  heroThreeQuarter: ASSET_MANIFEST.hero.currentSrc,
  macroChassisRim: ASSET_MANIFEST.chassisMacro.currentSrc,
  macroWeave: ASSET_MANIFEST.bentoWeave.currentSrc,
} as const;

export const NAV_LINKS = [
  { label: "ACOUSTICS", href: "#acoustics", chapterId: "acoustics" },
  { label: "ARCHIVE", href: "#archive", chapterId: "archive" },
  { label: "FINISH", href: "#configurator", chapterId: "configurator" },
  { label: "SPECS", href: "#specs", chapterId: "specs" },
] as const;

/* Supplied SYS_01 engineering targets for the Section 2 readout. */
export const SWISS_INDEX_METRICS: SwissMetric[] = [
  {
    id: "driver",
    numeral: "40",
    unit: "mm",
    pillar: "DRIVER",
    detail: "Beryllium-coated dynamic driver",
  },
  {
    id: "mass",
    numeral: "265",
    unit: "g",
    pillar: "CHASSIS",
    detail: "Milled alloy chassis weight",
  },
  {
    id: "anc",
    numeral: "-45",
    unit: "dB",
    pillar: "ANC",
    detail: "Hybrid active noise reduction",
  },
  {
    id: "dac",
    numeral: "192",
    unit: "kHz",
    pillar: "WIRED USB-C",
    detail: "24-bit wired USB-C audio",
  },
];

/* Five SYS_01 finishes and hardware details for the product archive. */
export const SHOWCASE_CARDS: ShowcaseCardItem[] = [
  {
    id: "obsidian-slate",
    title: "OBSIDIAN SLATE",
    pill: "Slate",
    caption: "Slate anodized finish over milled aluminum",
    image: ASSET_MANIFEST.finishObsidian.currentSrc,
    alt: "KERN SYS_01 in Obsidian Slate, three-quarter studio render",
    stage: "slate",
  },
  {
    id: "acoustic-grille",
    title: "ACOUSTIC GRILLE",
    pill: "Detail",
    caption: "Perforated outer shell and recessed mic ports",
    image: ASSET_MANIFEST.finishObsidian.currentSrc,
    alt: "Close detail of the SYS_01 Obsidian Slate earcup grille and side ports",
    stage: "teal",
    cropScale: 2.3,
    focalPoint: [0.64, 0.52],
  },
  {
    id: "pine-titanium",
    title: "PINE TITANIUM",
    pill: "Pine",
    caption: "Muted pine-slate metallic finish",
    image: ASSET_MANIFEST.finishPine.currentSrc,
    alt: "KERN SYS_01 in Pine Titanium, three-quarter studio render",
    stage: "pine",
  },
  {
    id: "anodized-silver",
    title: "ANODIZED SILVER",
    pill: "Silver",
    caption: "Anodized Silver satin aluminum finish",
    image: ASSET_MANIFEST.finishSilver.currentSrc,
    alt: "KERN SYS_01 in Anodized Silver, three-quarter studio render",
    stage: "silver",
  },
  {
    id: "yoke-hinge",
    title: "YOKE & HINGE",
    pill: "Assembly",
    caption: "Machined pivot assembly beside the cushion seam",
    image: ASSET_MANIFEST.finishSilver.currentSrc,
    alt: "Close detail of the SYS_01 Anodized Silver yoke pivot and cushion seam",
    stage: "navy",
    cropScale: 2.25,
    focalPoint: [0.54, 0.62],
  },
];

export const PRODUCT_FINISHES: ProductFinish[] = [
  {
    id: "obsidian",
    name: "Obsidian Slate",
    shortCode: "SLATE",
    metaCode: "SLATE · TYPE III HARDCOAT",
    description:
      "Dark bead-blasted aluminum paired with matte black lambskin cushions for a low-reflectance studio finish.",
    finishValue: "Anodized aluminum (slate)",
    materialSubtitle: "Anodized aluminum · Matte black leather",
    code: "KERN SYS_01 // OBS_SL",
    alloy: "Anodized aluminum",
    coating: "Matte black leather",
    weightDelta: "265 G · PROVISIONAL",
    swatchHex: "#2C353A",
    swatchRimHex: "#192024",
    softboxGlow: "rgba(37, 53, 58, 0.6)",
    image: ASSET_MANIFEST.finishObsidian.currentSrc,
    viewerScale: 1,
    alt: "KERN SYS_01 headphones in Obsidian Slate three-quarter studio view",
  },
  {
    id: "silver",
    name: "Anodized Silver",
    shortCode: "SILVER",
    metaCode: "SILVER · BEAD-BLASTED ALLOY",
    description:
      "Unpigmented natural aluminum housing with a crisp satin grain that catches edge lighting across the chamfered bezel.",
    finishValue: "Anodized aluminum (natural silver)",
    materialSubtitle: "Anodized aluminum · Matte black leather",
    code: "KERN SYS_01 // AN_SLV",
    alloy: "Anodized aluminum",
    coating: "Matte black leather",
    weightDelta: "265 G · PROVISIONAL",
    swatchHex: "#C8D3D6",
    swatchRimHex: "#9AA8AD",
    softboxGlow: "rgba(52, 65, 71, 0.6)",
    image: ASSET_MANIFEST.finishSilver.currentSrc,
    viewerScale: 1,
    alt: "KERN SYS_01 headphones in Anodized Silver three-quarter studio view",
  },
  {
    id: "pine",
    name: "Pine Titanium",
    shortCode: "PINE",
    metaCode: "PINE · PVD TITANIUM COAT",
    description:
      "Dark desaturated pine-slate metallic coating tuned to match the structural palette without gloss or saturation shift.",
    finishValue: "PVD-coated titanium finish",
    materialSubtitle: "PVD-coated titanium · Matte black leather",
    code: "KERN SYS_01 // PN_TI",
    alloy: "PVD-coated titanium",
    coating: "Matte black leather",
    weightDelta: "265 G · PROVISIONAL",
    swatchHex: "#2F423C",
    swatchRimHex: "#1C2A26",
    softboxGlow: "rgba(38, 56, 51, 0.6)",
    image: ASSET_MANIFEST.finishPine.currentSrc,
    viewerScale: 1.55,
    alt: "KERN SYS_01 headphones in Pine Titanium three-quarter studio view",
  },
];

/* 2-column Precision Specs Matrix (8 clean readable rows) */
export const PRECISION_SPECS: SpecMatrixRow[] = [
  { label: "FREQUENCY RESPONSE", value: "20 HZ–40 KHZ · WIRED" },
  { label: "ACTIVE NOISE CANCELLATION", value: "UP TO 45 DB · HYBRID ANC" },
  { label: "BATTERY LIFE", value: "UP TO 48 HOURS · ANC OFF/STANDARD" },
  { label: "DIGITAL AUDIO", value: "192 KHZ / 24-BIT · WIRED USB-C" },
  { label: "DRIVER", value: "40 MM BERYLLIUM-COATED DYNAMIC" },
  { label: "CHASSIS", value: "265 G · MILLED ALLOY" },
  { label: "ANALOG BYPASS", value: "3.5 MM WIRED" },
  { label: "REFERENCE TUNING", value: "STEREO" },
];

export const TRUST_STRIP_ITEMS = [
  "Closed-back acoustic housing",
  "Hybrid active noise cancellation",
  "Wired USB-C digital audio",
  "Analog 3.5 mm bypass",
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
