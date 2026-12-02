/** The animated pixel-art scenes (src/components/visuals), each drawn at 96×40: one per project. */
export type ProjectVisual =
  | "btc-cycle"
  | "market-intel"
  | "whale-tracker"
  | "reference-call"
  | "analog-camera"
  | "jargon-decoder"
  | "portrait-frame"
  | "instaclaw-deploy"
  | "house-build"
  | "migration-flow"
  | "machine-teardown"
  | "photo-relight"
  | "use-case-gallery"
  | "mora"
  | "drawn-in-code"
  | "paper-kite";

/** One row of the home page's index. */
export interface Project {
  title: string;
  /** Leave it out for a project that isn't public yet: the row then has no link. */
  url?: string;
  /** What it is, in one line. */
  line: string;
  /** Who it's for, or what kind of thing it is, at the end of the row. */
  kind: string;
  /** Its animated pixel scene, beside the row. */
  visual: ProjectVisual;
}

export interface Essay {
  title: string;
  url: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  lang: "en" | "zh";
}

export interface Picture {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** One of the films on /animation, with its museum label. */
export interface ArtPiece {
  title: string;
  url: string;
  image: Picture;
  /** One line on the label. */
  caption: string;
  /** The small print on the label: medium, size, length. */
  details: string;
}
