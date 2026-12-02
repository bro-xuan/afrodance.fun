import type { ArtPiece, Essay, Project } from "@/types";

// The home page is a short letter and an index. The index has four groups, in this order: the
// apps, the newsletter, the art, and everything else ("Also made"). Each project is one row with
// its animated pixel scene (src/components/visuals, by the name in `visual`).

export const siteConfig = {
  name: "afrodance.fun",
  owner: "Stefan Wang",
  socials: {
    github: "https://github.com/bro-xuan",
    twitter: "https://x.com/Erc721_stefan",
    linkedin: "https://www.linkedin.com/in/stefan-wang-6516bb187/",
    substack: "https://substack.com/@stefanwangeth",
  },
  /** Who's behind the site, beside the portrait. */
  bio: "I build products on the internet, mostly with AI and crypto, from the Netherlands.",
  /** The tags under the bio. */
  tags: ["AI", "Crypto", "SaaS", "EN / 中文 / DE"],
};

// ── 1. The apps ───────────────────────────────────────────────────────────────────────────────
// Mora leads. It has been on the App Store since 2026-11-26.
export const apps: Project[] = [
  {
    title: "Mora",
    url: "https://apps.apple.com/app/mora-couples-relationship/id6834345603",
    line: "Everything for the two of you. On the App Store.",
    kind: "For couples",
    visual: "mora",
  },
  {
    title: "Predictooor",
    url: "https://www.predictooor.xyz",
    line: "A Polymarket whale tracker: track smart money before the market moves.",
    kind: "For Polymarket traders",
    visual: "whale-tracker",
  },
  {
    title: "ReferReady",
    url: "https://referready.com",
    line: "Job referrals from people at your dream company.",
    kind: "For job seekers",
    visual: "reference-call",
  },
];

// ── 2. The newsletter ─────────────────────────────────────────────────────────────────────────
// The sign-up is on whatpeoplemade.com itself, so the row goes there (see 0.5.12.0).
export const newsletter: Project & { archiveUrl: string } = {
  title: "What People Made",
  url: "https://www.whatpeoplemade.com",
  line: "A daily gallery of real AI use cases, and a weekly AI newsletter.",
  kind: "Subscribe",
  visual: "use-case-gallery",
  archiveUrl: "https://buttondown.com/afrodance/archive/",
};

export const essays: Essay[] = [
  {
    title: "The End of Human Labor",
    url: "https://stefanwang.substack.com/p/the-end-of-human-labor",
    date: "2026-06-09",
    lang: "en",
  },
  {
    title: "AI时代的MBB",
    url: "https://stefanwang.substack.com/p/aimbb",
    date: "2026-06-09",
    lang: "zh",
  },
];

// ── 3. The art ────────────────────────────────────────────────────────────────────────────────
// The three cities drawn in code are one project, with its own page: /animation.
export const drawnInCode: Project & { note: string } = {
  title: "Drawn in code",
  url: "/animation",
  line: "Amsterdam, London and Berlin, drawn in code line by line.",
  kind: "Three animations",
  visual: "drawn-in-code",
  note: "A series, 2026. Nothing in them is an image: the page works out every line as it loads.",
};

// Amsterdam and London's pictures are their share images; Berlin's is the same kind of still
// (the finished city, 1200×630), made for this site only: Berlin has no share image.
export const films: ArtPiece[] = [
  {
    title: "Amsterdam",
    url: "/animation-amsterdam",
    image: {
      src: "/home/amsterdam.jpg",
      alt: "An isometric drawing of Amsterdam seen from above: nine neighbourhoods separated by canals, with Centraal Station, the Rijksmuseum, a windmill, boats and bridges, and four small islands off the corners.",
      width: 960,
      height: 504,
    },
    caption: "Canals, trams and boats, and a wedding on the palace balcony.",
    details: "115 kB of code, no images · 80 s loop",
  },
  {
    title: "London",
    url: "/animation-london",
    image: {
      src: "/home/london.jpg",
      alt: "An isometric drawing of London seen from above: the Thames winding between nine neighbourhoods, with the Houses of Parliament, St Paul's, the Tower and Tower Bridge, the London Eye and the Shard, red buses on the streets, and four small islands off the corners.",
      width: 960,
      height: 504,
    },
    caption: "The Thames, Tower Bridge lifting for a barge, and ducks crossing outside the palace.",
    details: "165 kB of code, no images · 80 s loop",
  },
  {
    title: "Berlin",
    url: "/animation-berlin",
    image: {
      src: "/home/berlin.jpg",
      alt: "An isometric drawing of Berlin seen from above: the Spree winding past nine neighbourhoods, with the Brandenburger Tor, the Reichstag, the TV tower, the Berliner Dom on Museum Island and the Oberbaumbrücke, and islands for Wannsee, Tempelhofer Feld and Treptower Park.",
      width: 960,
      height: 504,
    },
    caption: "The Spree, the U1 over the Oberbaumbrücke, and a soap bubble under the Gate.",
    details: "122 kB of code, no images · 78 s loop",
  },
];

export const museum: Project = {
  title: "World Analog Photography Museum",
  url: "https://analogcams.com",
  line: "A museum of every analog camera ever made.",
  kind: "7,800+ cameras",
  visual: "analog-camera",
};

// ── Also made ─────────────────────────────────────────────────────────────────────────────────
export const alsoMade: Project[] = [
  {
    title: "CineGlow",
    url: "https://apps.apple.com/app/cineglow-relight-your-photos/id6833859824",
    line: "Relights the photos you took, and you still look like you",
    kind: "iOS app",
    visual: "photo-relight",
  },
  {
    title: "3D of Everything",
    url: "/3d-of-everything",
    line: "Real machines to turn over and take apart in 3D",
    kind: "3D",
    visual: "machine-teardown",
  },
  {
    title: "Market Intel",
    url: "/marketintel",
    line: "A BTC trading desk on one page",
    kind: "Trading",
    visual: "market-intel",
  },
  {
    title: "BTC Bottom & Top Indicator",
    url: "/bottom_indicator",
    line: "How close Bitcoin is to a cycle bottom or top",
    kind: "On-chain",
    visual: "btc-cycle",
  },
  {
    title: "Paper Kite",
    url: "https://paperkite.eu",
    line: "An agentic social media agency for local businesses",
    kind: "Agency",
    visual: "paper-kite",
  },
  {
    title: "China Migration",
    url: "/china-migration",
    line: "Thirty years of migration in and out of China, as particle flows",
    kind: "Data viz",
    visual: "migration-flow",
  },
  {
    title: "NL House Buying Tool",
    url: "/NLHousebuying",
    line: "Mortgage, tax and rent-vs-buy for a home in the Netherlands",
    kind: "Calculator",
    visual: "house-build",
  },
  {
    title: "Corporate Translator",
    url: "/corperate_translator",
    line: "Corporate jargon into plain English, with a live BS score",
    kind: "Web toy",
    visual: "jargon-decoder",
  },
  {
    title: "Earl",
    url: "https://www.earl.homes",
    line: "Classical portraits from a single selfie",
    kind: "AI art",
    visual: "portrait-frame",
  },
  {
    title: "InstaClaw",
    url: "https://www.instaclaw.cloud",
    line: "AI assistants on EU servers in 60 seconds",
    kind: "AI hosting",
    visual: "instaclaw-deploy",
  },
];

/** Every project the index lists, in page order. */
export const projects: Project[] = [...apps, newsletter, drawnInCode, museum, ...alsoMade];
