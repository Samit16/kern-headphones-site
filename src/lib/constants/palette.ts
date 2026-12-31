export const PALETTE = {
  environments: {
    petrolDepth: "#102F38",
    midnightBlue: "#172B48",
    deepAtlantic: "#244653",
    forest: "#29483F",
    eucalyptus: "#45665D",
    sageSteel: "#657C75",
  },
  accents: {
    burnishedCopper: "#B9785B",
    mutedRose: "#C16C72",
    dustyViolet: "#765A80",
  },
  neutrals: {
    coolMist: "#D6E0E2",
    silverHaze: "#A2B2B6",
    mutedSteel: "#687C83",
  },
} as const;

export const CHAPTER_ATMOSPHERES = {
  hero: {
    from: PALETTE.environments.petrolDepth,
    to: PALETTE.environments.midnightBlue,
  },
  philosophy: {
    from: PALETTE.environments.deepAtlantic,
    to: PALETTE.environments.forest,
  },
  object: {
    from: PALETTE.environments.midnightBlue,
    to: "#162436",
  },
  invisible: {
    from: PALETTE.environments.petrolDepth,
    to: "#162030",
    accent: PALETTE.accents.dustyViolet,
  },
  human: {
    from: PALETTE.environments.forest,
    to: PALETTE.environments.eucalyptus,
  },
  finale: {
    from: "#0C222A",
    to: PALETTE.environments.midnightBlue,
  },
} as const;
