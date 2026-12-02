# afrodance.fun

A pixel-art portfolio site: a short letter and an index of everything I've made. Built with Next.js and Tailwind CSS.

## The home page

The pixel portrait and who I am, then every project as one row of a ledger, grouped Apps, Newsletter,
Art and Also made, then Say hi. Each row is the project's name, what it is, one line on it, and its
animated pixel scene (`src/components/visuals`, one per project; they freeze on their finished frame
with reduced motion). The content is all in `src/data/projects.ts`.

The three cities drawn in code are one art project: the home page gives them one row, and
`/animation` shows Amsterdam, London and Berlin with the way into each film.

The text is set in a 16-pixel bitmap font made for the site from DotGothic16
(`src/components/home/fonts/dot16.woff2`, built by `scripts/build-dot-font.py`; see that script
for why). It only sits on whole pixels at 16px and 32px, so the home page sets type in px.

Paper Kite, the agency, has its own domain. Until 2026-11-15 a static copy of its site lived here at
/paperkite; `next.config.ts` sends every old afrodance.fun/paperkite link on to the same page on
paperkite.eu. Don't put anything back in `public/paperkite`: Cloudflare would serve it before the
redirect.

## Projects

| Project | Description |
|---------|-------------|
| **Mora** | iOS app for couples: everything for the two of you ([App Store](https://apps.apple.com/app/mora-couples-relationship/id6834345603)) |
| **What People Made** | Daily gallery of real AI use cases from posts on X, plus a weekly AI newsletter ([whatpeoplemade.com](https://www.whatpeoplemade.com)) |
| **CineGlow** | iOS app that relights photos you already took (golden hour, film flash and more) ([App Store](https://apps.apple.com/app/cineglow-relight-your-photos/id6833859824)) |
| **Predictooor** | Real-time Polymarket whale tracker with smart alerts and wallet analytics |
| **ReferReady** | Job referrals from people at your dream company |
| **Drawn in code** | Amsterdam, London and Berlin, drawn in code line by line (/animation) |
| **World Analog Photography Museum** | A museum of every analog camera ever made ([analogcams.com](https://analogcams.com)) |
| **3D of Everything** | Real machines to turn over, look inside and take apart in 3D |
| **Corporate Translator** | Decodes corporate jargon into plain English, live BS score included |
| **Earl** | AI-powered bespoke portraiture — turn any photo into a classical artwork |
| **InstaClaw** | Deploy OpenClaw AI assistants to European servers in under 60 seconds |
| **NL House Buying Tool** | End-to-end calculator for buying property in the Netherlands |
| **China Migration** | Three decades of China migration visualized as particle flows |
| **Market Intel** | BTC trading desk on one page, scored into an intraday, swing and macro bias |
| **BTC Bottom & Top Indicator** | On-chain signal dashboard scoring how close Bitcoin is to a cycle bottom or top |
| **Paper Kite** | An agentic social media agency for local businesses ([paperkite.eu](https://paperkite.eu)) |

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4, CSS Modules, NES.css (still used by the older pages)
- **UI Components:** shadcn/ui (8-bit variants) + Radix UI
- **Fonts:** Afrodance Dot 16 (the home page, from DotGothic16), Press Start 2P (the wordmark), Pixelify Sans (older pages)

## Getting Started

```bash
git clone https://github.com/bro-xuan/afrodance.fun.git
cd afrodance.fun
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with pixel fonts
│   ├── page.tsx            # The home page: the letter and the index
│   ├── animation/          # /animation: Drawn in code, the three cities as one art project
│   ├── animation-amsterdam/ # /animation-amsterdam: an isometric Amsterdam that draws itself (WebGL2). engine/ is the pen and renderer, scene/ the city
│   ├── animation-berlin/   # /animation-berlin: the same kind of film for Berlin, scaffolded from the drawn-in-code skill, with its own copy of the engine. scene/grid.ts is the layout, scene/city.ts the ground, river and traffic, scene/blocks/ one file per place
│   └── animation-london/   # /animation-london: the same kind of film for London, with its own copy of the engine. scene/blocks/ has one file per place
├── components/
│   ├── home/               # The home page and /animation: intro, index rows, groups, footer garden, fonts, home.module.css
│   ├── visuals/            # One animated pixel-art scene per project (*Visual.tsx), registry.ts, and their keyframes in visuals.css
│   ├── KonamiEasterEgg.tsx # Konami code easter egg
│   └── ui/                 # shadcn/ui + 8-bit component variants
├── data/
│   ├── projects.ts         # All site content: the projects, the newsletter, the essays, the films, config
│   └── sprites.ts          # Pixel-art sprite data (the footer's critters, Mora's pet) + palette
├── hooks/
│   └── useKonamiCode.ts    # Konami code detection hook
├── lib/
│   └── utils.ts            # Utility functions
└── types/
    └── index.ts            # TypeScript type definitions
public/
├── 3d-of-everything/       # 3D of Things, baked in by `npm run export` in bro-xuan/3d-of-things (don't edit by hand)
└── date-scoring/           # Date Scoring app assets
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run the vitest suite |
| `npm run fetch:indicators` | Refresh the BTC Bottom Indicator data snapshot |
| `npm run preview` | Build for Cloudflare and run it locally in the Workers runtime |
| `npm run deploy` | Build for Cloudflare and deploy the `afrodance-fun` Worker |

## Hosting

Cloudflare Workers, via the [OpenNext adapter](https://opennext.js.org/cloudflare), serving
afrodance.fun and www.afrodance.fun. Config is in `wrangler.jsonc` and `open-next.config.ts`.
Pushes to `main` deploy through Workers Builds; `npm run deploy` deploys from your machine.

- The Worker is placed next to AWS Frankfurt (`placement.region`), since exchange APIs refuse US IPs.
  Binance refuses Cloudflare's IPs anyway, so the `/api/marketintel` routes fall back to Bybit
  (`src/app/api/marketintel/_lib/bybit.ts`).
- Cloudflare doesn't cache a Worker's own responses. `_lib/edge-cache.ts` caches the market routes
  for their `s-maxage` and keeps the last healthy copy when an upstream briefly refuses.
- Redis (guestbook, pulse history) is optional and off. To turn it on, set the Worker secrets
  `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` with `npx wrangler secret put`.

## Easter Egg

Try the Konami code on the homepage: `up up down down left right left right B A`
