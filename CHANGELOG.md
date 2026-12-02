# Changelog

All notable changes to afrodance.fun are documented here.
Format: `## [MAJOR.MINOR.PATCH.MICRO] - YYYY-MM-DD`

## [0.10.0.0] - 2026-12-02

### Changed
- **The home page is a short letter and an index.** After the personal sites people were passing round on X (benji.org, rog.ie and the ones in the replies): the pixel portrait and who Stefan is, then every project as one row in a ledger, grouped Apps, Newsletter, Art and Also made, then Say hi. Each row has the project's name, what it is, one line on it, and its animated pixel scene: twice the size for the apps, the newsletter and the art.
- **The three cities are one art project, Drawn in code, at /animation.** The home page gives them one row; their page shows Amsterdam, London and Berlin, each with its picture, a line on what happens in it, and the way into the film.
- **Mora and CineGlow link straight to the App Store.** Both are out: Mora since 2026-11-26, CineGlow since 2026-11-30.
- **The text is set in a true 16-pixel bitmap font.** DotGothic16, redrawn onto an exact pixel grid (its dots fell between pixels, so every stroke was soft) with proportional Latin, a serifed capital I so "AI" doesn't read "Al", and only the characters the site uses: 6 kB, served from the site. `scripts/build-dot-font.py` builds it. The scanlines are off on these two pages, since they greyed a font with one-pixel strokes.
- **The footer is the critters standing in the grass**, with the Konami hint and the way back up.

### Added
- **Three new pixel scenes, for the projects that had none**: Mora's pet walks off one phone and onto the other while a heart beats between them; Berlin draws itself under a pencil beside a finished Amsterdam and London; the Paper Kite kite rides the wind.

### Removed
- **The top bar, the apps carousel, the gallery wall and the hover previews**, and with them the critters that walked and hopped round the old sections, the scroll progress bar and the scroll-in reveals.
- **The scene animations no longer load on every page.** Their keyframes moved from `globals.css` into `src/components/visuals/visuals.css`, which only pages that show a scene load.

## [0.9.0.0] - 2026-11-20

### Changed
- **A new home page, led by three kinds of project.** It opens with a short intro (the pixel portrait, who Stefan is, and his tags), then the selected projects in order: the apps, the newsletter and the art. Each has its own section below, in one calm column on warm paper with the pixel style kept.
- **The apps turn over as a carousel.** Mora, Predictooor and ReferReady each get a full slide: Mora with two pixel phones and a pet walking between them, the web apps with their animated scenes. On a wide screen it moves on every eight seconds (the active tab fills up as it goes) and holds still while you're looking at it. Tabs, arrows and swipes pick one by hand.
- **What People Made has its own section**, with the gallery in a pixel browser window, Subscribe, past issues, and the longer essays.
- **The art hangs on a gallery wall.** Amsterdam, London and Berlin are gold-framed pictures with museum labels, and the analog camera museum hangs in a black frame of its own.
- **Everything else moved into "Also made"**, one line each at the bottom: CineGlow, 3D of Everything, Market Intel, the BTC indicator, Paper Kite, China Migration, the NL House Buying Tool, Corporate Translator, Earl and InstaClaw. On a wide screen, hovering a row shows its animated scene beside the list.

## [0.8.0.0] - 2026-11-19

### Added
- **Berlin, drawn in code, at /animation-berlin.** A blank page sketches itself into an isometric Berlin: the Spree flows in first, then nine places arrive as pencil lines that take their colour a moment later. The camera goes round them (Schloss Charlottenburg, the Tiergarten, City West, Kreuzberg, Friedrichshain, Alexanderplatz, Prenzlauer Berg, the Reichstag, the Brandenburger Tor), swings out to Wannsee, Tempelhofer Feld and Treptower Park, stops at Museum Island in the middle of the river, and ends close in on a man blowing a giant soap bubble under the Gate. Then night falls, the TV tower and the Reichstag dome light up, fireworks go up, and the page fades to blank and starts again. One loop takes about 78 seconds.
- **Berlin things happen on cue.** The yellow U1 rattles over the Oberbaumbrücke as the camera reaches Friedrichshain, the WELT balloon rises beside Checkpoint Charlie, the Dom's bells ring and its pigeons scatter, the Mauerpark karaoke crowd does a wave, Goldelse catches the sun, and the cinema premiere in City West is all camera flashes.
- **A city with a river through it.** Cars, Trabis, yellow double-deckers and trams drive on the right, over the bridges across the Spree, and never collide; excursion boats and rafts keep to their side of the river under every bridge. The line where the Wall stood is set into the road in cobbles round the Gate, and every crossing has the little green Ampelmann.
- **The same controls as the other two films.** Drag to look around, scroll or pinch to zoom, "back to the tour" hands the camera back, Space pauses and R draws it again; with reduced motion switched on the finished city stands still. Every line is geometry the page works out when it loads, about 122 kB of code over the wire, drawn with WebGL2.

## [0.7.0.0] - 2026-11-19

### Added
- **London, drawn in code, at /animation-london.** A blank page sketches itself into an isometric London: the Thames flows in first, then nine places arrive one after another as pencil lines that take their colour a moment later. The camera then goes round them (Westminster, the South Bank, Bankside, London Bridge, the Tower, St Paul's, Bloomsbury, the West End, Buckingham Palace), swinging out on the way to four islands off the corners of the page (Wimbledon, Greenwich, Camden Lock, Notting Hill), and ends close in on a policeman holding up the traffic while a family of ducks crosses the road outside the palace. Then it pulls back and night falls: windows light up, the screens at Piccadilly glow, fireworks go up all along the river, and the page fades to blank and starts again. One loop takes about 80 seconds.
- **London things happen on cue.** Tower Bridge lifts for a sailing barge as the camera arrives, and the buses and cabs queue at its lights until it comes down. Big Ben strikes three, a point is won on Centre Court, the time ball drops at Greenwich, a narrowboat rises in Camden Lock, the carnival float comes down Portobello Road, and it comes to swords on the stage of the Globe.
- **The traffic behaves.** Red buses, black cabs, cars and cyclists drive on the left, queue behind a bus at its stop, and wait at the crossing when somebody steps out. River boats keep to their lanes under five bridges, and Tube trains run in the cut-away sides of the city, calling at Waterloo, London Bridge and Tower Hill.
- **The same controls as Amsterdam.** Drag to look around, scroll or pinch to zoom, and "back to the tour" hands the camera back; Space pauses and R draws it again. With reduced motion switched on, the page shows the finished city standing still. Nothing in it is an image: every line is geometry the page works out when it loads, about 165 kB of code over the wire, drawn with WebGL2. Shared links show a picture of the finished city.

## [0.6.0.0] - 2026-11-19

### Added
- **Amsterdam, drawn in code, at /animation-amsterdam.** A blank page sketches itself into an isometric Amsterdam: the water spreads out first, then nine neighbourhoods arrive one after another as pencil lines that take their colour a moment later. The camera then goes round them (Centraal Station, the Oosterdok, De Gooyer and Artis, the Amstel, the Rijksmuseum, the markets, Vondelpark, the Jordaan, the Dam), swinging out on the way to four islands off the corners of the page (Noord, a tulip polder, the Arena, Schiphol), and ends close in on a wedding on the palace balcony. Then it pulls back and evening falls: windows light up, the bridges are strung with bulbs, fireworks go off, and the page fades to blank and starts again. One loop takes about 80 seconds.
- **Everything in it moves, on cue.** Trams, trains, ferries, canal boats, cyclists and walkers follow their own routes; boats pass under the bridges and cyclists go over them. The Skinny Bridge opens for a barge as the camera arrives, a goal goes in at the Arena, and the plane that leaves Schiphol is overhead at the next stop.
- **You can take the camera.** Drag to look around, scroll or pinch to zoom (arrow keys and plus and minus do the same), and "back to the tour" hands it back. Space pauses and R draws it again. With reduced motion switched on, the page shows the finished city standing still, and you can still look around it.
- **Nothing in it is an image.** Every line and patch of colour is geometry the page works out when it loads, about 115 kB of code over the wire, drawn with WebGL2. Shared links show a picture of the finished city.

## [0.5.15.0] - 2026-11-18

### Changed
- **The top of the page is one line, not two boxes.** Under the tags it now says "I curate the most awesome AI use cases every day, plus a weekly AI newsletter — What People Made", centred, and the whole line opens whatpeoplemade.com in a new tab. The top bar no longer says Amsterdam.
- **Paper Kite is one line above the projects.** The agency's own section is gone. Right above the projects it says "Running an agentic social media agency for my apps' growth: Paper Kite", with a thin bracket dropping onto the projects it grows; Paper Kite opens paperkite.eu in a new tab. The sections count from 01 again, the top bar drops "Agency", and shared links describe the site the same way.
- **The projects, writing, contact and footer sections share the framed pixel-window look**, and the contact box adds Substack.

### Removed
- **The guestbook**, and its "Leave a message" link.

## [0.5.14.0] - 2026-11-15

### Changed
- **The agency box opens with Paper Kite's own line.** Its headline reads "Agentic social media scheduler for brands, local businesses and SaaS.", the line paperkite.eu opens with, instead of "Up your social media game. On autopilot." Its lines come out even, so no word is left alone on the last one.

## [0.5.13.0] - 2026-11-15

### Changed
- **Paper Kite's site lives at paperkite.eu.** The agency box's "Visit Paper Kite" button and its scene open paperkite.eu in a new tab, and every old afrodance.fun/paperkite link goes on to the same page there. The copy of the site that was kept here is gone.

## [0.5.12.0] - 2026-11-14

### Changed
- **The Subscribe button asks for the newsletter and takes you to its site.** It reads "Subscribe to my AI newsletter" and opens whatpeoplemade.com, where the sign-up is. Hovering it says where it goes and what's in each issue.

## [0.5.11.0] - 2026-11-14

### Changed
- **Paper Kite is "an agentic social media agency".** The hero's box now reads "I run an agentic social media agency: Paper Kite", the intro opens with "I run an agentic social media agency for local businesses", and shared links preview the same way.
- **The Subscribe button says what it's for.** It reads "Subscribe to whatpeoplemade.com", so it no longer looks like it belongs to the agency in the box beside it.

### Fixed
- **The Subscribe button's border is solid.** In Chrome and Safari it was drawn as a row of dots.

## [0.5.10.0] - 2026-11-14

### Changed
- **One box up top, not two.** The hero used to stack two boxes that looked alike, one for the agency and one for the newsletter. Now "I run a creative content agency: Paper Kite" stands alone, and the newsletter is a red Subscribe button next to it that goes straight to the sign-up. On a phone the button sits under the box.

## [0.5.9.0] - 2026-11-13

### Changed
- **afrodance.fun/paperkite is the new Paper Kite site.** The one that puts your social media on autopilot: how the studio works, what it makes, pricing, the FAQ, and Inside the studio for a café, a restaurant and a spa (demo businesses, sample numbers). "Get started" and the plan buttons open an email to the studio. It replaces the earlier agency site that went up there an hour before.

## [0.5.8.0] - 2026-11-13

### Added
- **Paper Kite's own site lives at afrodance.fun/paperkite.** Its services, pricing, website and ad concepts, films and intro form are now part of this site. The intro form opens your email app with your request written out, addressed to the studio.

### Changed
- **The agency box is shorter.** It keeps the pitch, the facts and what the agency won't do, with one button to its site. The LinkedIn button and the four steps are gone.

## [0.5.7.0] - 2026-11-13

### Added
- **Paper Kite, my creative content agency, now leads the page.** A new section right under the intro says what the agency does for a local business (it plans their posts every week from their own photos, and the owner says yes on their phone), walks through the four steps of a week with it, and lists what it won't do: stock photos, fake reviews, unlabelled AI images, asking for passwords, or prices nobody confirmed. It links to paperkite.studio and to LinkedIn.
- **The agency gets its own pixel scene.** An owner's phone approves a café, a florist and a shop post one at a time; each hops onto its day of the week (Instagram, TikTok, Facebook), then hearts pop up over the week. With reduced motion it rests on the full week.
- **"I run a creative content agency: Paper Kite" up top.** The hero points to the agency first, above the newsletter link.

### Changed
- **The intro opens with the agency.** "Hi, I'm Stefan" now starts with "I run a creative content agency helping local businesses up their social media game", with a Marketing tag next to AI, Crypto and SaaS.
- **Getting in touch puts business first.** The contact box asks about better posts for your business before AI and crypto, LinkedIn is the main button, and "or a job" is gone. Shared links now preview as the agency instead of "Open to AM / Sales roles".

## [0.5.6.0] - 2026-11-13

### Added
- **What People Made is the featured project.** A wide card at the top of Projects introduces the gallery of real AI use cases at whatpeoplemade.com (1,300+ so far, new picks every day) with its own pixel scene: the gallery fills in tile by tile, the week's picks get framed, and the weekly issue prints itself and flies off. It links to the gallery, the newsletter sign-up and the past issues.
- **The weekly AI newsletter, up top.** "I run a weekly AI newsletter: What People Made" now sits under the tagline in the hero and jumps to the featured card, and the About blurb mentions it too.
- **CineGlow joins the grid.** The iOS app that relights photos you already took gets a darkroom scene: a line of light turns an overcast selfie into golden hour, next to a film canister and a strip of looks. It isn't on the App Store yet, so its card has no link and a greyed-out "Coming soon" button.

### Removed
- **Greenroom and ADHD Saver are off the portfolio**, along with their card animations. The `/adhd_saver` page and its downloadable source and sounds are gone too.

### Fixed
- **Words with "fi" and "fl" read properly.** The pixel body font drew those letter pairs as one "A"-like glyph, so "first" read "Arst" and the Writing section's "fireside chat" read "Areside chat". Ligatures are now off wherever that font is used.

## [0.5.5.0] - 2026-11-12

### Changed
- **afrodance.fun is back up, now on Cloudflare.** Vercel had paused the site, so every page answered "Payment required". It now runs on Cloudflare Workers, at afrodance.fun and www.afrodance.fun, with every page, the 3D machines and Date Scoring where they were.
- **Market Intel keeps working without Binance.** Binance refuses requests from Cloudflare, so the liquidation map now builds from Bybit's open interest when it has to, and says which exchange it used. The BTC lines in the cross-asset and ETF panels and the derivatives price line fall back to Bybit too.
- **Market Intel panels blank out less.** Each data feed is now cached for its refresh window. When an exchange briefly refuses a refresh, the page keeps the last good numbers (up to 30 minutes old) instead of showing an empty panel.

### Fixed
- **A panel no longer says "Unavailable" for a source a backup covered.** If Binance failed but Bybit filled in, the warning is gone.

## [0.5.4.0] - 2026-10-19

### Changed
- **"How it works" in 3D of Everything is now a short film**, for all nineteen machines. Press it and the machine does its job once, start to finish, in 15 to 25 seconds: the key goes in and turns the lock, the shutter fires and winds on, the crank spins the drill's bit, the drum washes and then spins.
  - **You can see inside.** The casing, housing or body turns to glass and the moving parts stay solid, so you watch the pins ride the key's cuts or the hook carry the thread round the bobbin.
  - **No jumps.** The camera glides round the whole machine on one smooth path, at about one size, with no cuts and nothing running off the screen.
  - **One line of caption per shot** says what's happening. The side panel becomes the film's script: click a line to jump to it.
  - **Play, pause and scrub it** on the bar under the model, jump between its chapters, or slow it to ½× or ¼×. Space, the arrow keys and Esc work too. Drag the model to look closer and the film pauses; play again and the camera glides back. On a phone the bar sits along the bottom of the screen.
  - It replaces the step-by-step tour of paragraphs, charts and experiments.
- **The 3D of Everything page's pictures** are frames from the new films.

## [0.5.3.0] - 2026-10-19

### Added
- **Six more machines in 3D of Everything**, nineteen in all, each with real insides, a step-by-step "How it works" tour, live charts and experiments:
  - **Personal cassette player.** The shell opens on the tape transport: motor, belt, flywheel, a 2 mm capstan and pinch roller, the slip clutch and the cassette's reels. Run it and the capstan holds the tape at 4.76 cm/s while the reels speed up and slow down as their packs change.
  - **Pin tumbler lock.** A Kwikset KW1 cylinder in a deadbolt, built in code. Push the key in and the five pin stacks ride its cuts; try the right key, a wrong one or none, and a cutaway chart marks any pin left across the shear line.
  - **Desk lamp.** An Anglepoise-type arm whose springs match the head's weight at every angle. Move either arm and the weight's torque and the springs' stay equal on the chart; unhook the springs and it drops.
  - **Sewing machine.** A Singer 201-2 built in code from Singer's adjuster's manual. Turn the wheel and the hook goes round twice for every stitch, carrying each loop of the top thread right round the bobbin: the stitch is a lock, not a knot.
  - **Fire extinguisher.** A 3.3 kg dry-powder extinguisher cut open: about 35 g of nitrogen at 9.6 bar pushes the powder up a dip tube. Pull the pin and squeeze, and the gauge and the powder fall together over about 11 seconds; hold it upside down and only the gas comes out.
  - **Tape measure.** A 3 m tape opened up. Pull the blade out and the spring winds 20 turns tighter; press the lock and a shoe pinches the blade; run it out unsupported until it folds; and watch the loose hook slide its own 0.9 mm, so pushed and hooked readings both come out true.
- A new **Sound & music** category in the gallery.

## [0.5.2.0] - 2026-10-19

### Changed
- **The 3D of Everything page, redesigned.** `/3d-of-everything` now reads like a technical drawing sheet: each section opens with its heading beside a short summary, and the content sits in ruled cells instead of one long column.
  - **The pocket watch at the top is no longer cut off.** It's drawn across the whole hero, so it can swing and come apart past its box, and the tagline's column is wider.
  - **For any coding agent, not only Claude Code.** The page names the agents `npx skills add` installs into, Claude Code, Codex, Cursor, Gemini CLI and GitHub Copilot among them, with a new question on which agents it works with.
  - **Point at a machine in the collection to see it taken apart.** The closed watch sits beside its insides, each prompt tier shows an example machine and its time budget, the build times are a bar chart (the table is still under it), and installing is three steps with copy buttons.
  - **Slowing the watch reads "0.3 beats a second"**, not 0.30000000000000004.
- **The homepage card says "a skill for coding agents"** instead of "a Claude Code skill".

## [0.5.1.0] - 2026-10-18

### Added
- **3D of Everything on the homepage.** A new project card with its own pixel scene: a pocket watch takes itself apart into case, mainspring, wheels, balance and dial, the wheels turn while a red line follows the power from the crown, then it closes up and ticks. It holds still on the exploded view under reduced motion.

## [0.5.0.1] - 2026-10-18

### Fixed
- **`/3d-of-everything` shows the skill's page again, not the gallery.** Vercel answers a folder with its `index.html` before any rewrite, and the gallery was that file; now the skill's page is the folder's `index.html` and the gallery `objects/index.html`.

## [0.5.0.0] - 2026-10-18

### Added
- **3D of Everything at `/3d-of-everything`.** Real machines you can turn over, look inside and take apart in 3D, made with 3D of Things, a Claude Code skill:
  - **The skill's page** at `/3d-of-everything`, with the pocket watch running live at the top: hold W to wind it, S slows time to a twentieth, E takes it apart.
  - **Thirteen machines** at `/3d-of-everything/objects`, from a pocket watch, a Leica M3 and a Hasselblad-style SLR to the 2026 Roadster, a family car and a washing machine, each with a step-by-step "How it works" tour, live charts and experiments.
  - **Install the skill** with `npx skills add bro-xuan/3d-of-things` and name a machine; the source is on GitHub under MIT.
  - Baked in as static files by `npm run export` in bro-xuan/3d-of-things; two rewrites in `next.config.ts` give the clean URLs.

## 2026-10-11, Market Intel: real flows, desk levels, live macro

- **Liquidations that actually happened:** last 1h/4h/24h longs vs shorts liquidated (OKX fills scaled to all venues), hourly bars, the largest fills, and a live tape streaming Bybit and Binance liquidations into the page.
- **Perp CVD next to spot CVD** on the 1H chart, and a new read comparing spot and perp taker flow: spot-led moves are organic, perp-led ones tend to fade.
- **Funding and OI in context:** where funding sits among the last 90 days of prints and OI among the last 30 days.
- **Desk levels:** weekly and monthly VWAPs, 30-day volume profile (POC, value area), previous week high/low, the newest open CME gap, short-term-holder cost basis and realized price, and the Deribit gamma flip with call and put walls (replacing max pain).
- **Live cross-asset tape:** dollar, 10Y, Nasdaq and S&P futures and gold, plus how tightly BTC is trading with Nasdaq, the dollar and gold right now. A new pulse read turns today's equity and dollar moves into a BTC tailwind or headwind, weighted by that correlation.
- **More macro:** 10Y real yield, 2Y yield, SOFR − IORB funding stress, and the Treasury account and reverse repo on their own.

## 2026-10-11, Market Intel: check a trade

- **New "Check a trade" section.** Pick long or short and a horizon (and optionally your entry), and the page answers with: whether the pulse agrees, the reads for and against your trade, a stop just beyond the nearest chart level against you, the next two levels as targets, reward to risk and the breakeven win rate, options-implied odds of touching the target and the stop within the horizon, and the high-impact events landing before it ends.
- Warnings for the usual mistakes: a stop inside half a normal day's move, a stop more likely than not to be tagged, reward under risk, a liquidation pool between entry and stop, trading against the pulse, and an event inside an intraday window.

## 2026-10-11, Market Intel: bias by horizon, with a track record

- **The pulse now gives three biases, Intraday, Swing and Macro, instead of one blended number.** Each read counts only toward the horizons it informs, with its weight shown on its card, so a bullish intraday tape no longer cancels out bearish multi-week ETF flows.
- **New reads:** daily trend (vs the 200D and 50D, 20-day momentum in vol units), 24h tape (spot vs VWAP plus net taker buying, flags rallies without buyers), and liquidity/dollar/rates (net liquidity, stablecoins, dollar, 10Y).
- **Track record:** every hour the three scores are logged with BTC's price and later graded against the next 24h, 7 days and 30 days. Shows hit rate next to how often always-long would have been right, average return after bullish vs bearish calls, and the honest sample size. Hours with too few live reads are left out.
- **Key levels** now include the 50D and 200D averages.
- Falling open interest into a move now counts against it (short covering, capitulation) instead of being ignored.
- Polymarket ladders drop stale quotes that break the odds ordering (e.g. a $74K "above" at 53% under a $78K at 94%).

## 2026-10-11, Market Intel upgrade

- **Market pulse now gives one weighted net bias (−100 to +100)** instead of counting votes. Each read is scored against its normal range, so noise like near-zero funding no longer shows up as "bullish". Cards say whether a read is a flow, leverage, options, crowd or odds signal and whether it's contrarian.
- **New pulse reads:** options skew (25-delta risk reversal), 3-month futures basis, and Polymarket touch odds compared with what options imply.
- **Expected move:** 1-day and 7-day expected range from implied vol, implied vs realized vol, and term-structure shape.
- **New Price & levels section:** 1H and 1D candles with spot CVD, plus previous day high/low, 7-day range, weekly and monthly open, liquidation clusters, max pain and ±1σ lines, with a distance-from-spot ladder.
- **New Volatility & term structure section:** ATM implied vol, skew, butterfly, futures basis and options OI for every Deribit expiry.
- 24h high/low in the top bar; nav jumps no longer hide section titles under the header.

## [0.4.0.0] - 2026-10-11

### Added
- **Market Intel, a BTC trading monitor at `/marketintel`.** One white page with everything a trader checks before a position:
  - **Market pulse:** eight one-line reads (funding, OI regime, Binance positioning, ETF flows, Coinbase premium, nearby liquidations, Polymarket skew, Fear and Greed).
  - **Positioning:** open interest across Binance, Bybit, OKX, Hyperliquid, Bitget and Deribit; 48h OI in BTC vs price; OI change by venue; funding by venue; who is long.
  - **Liquidation map:** estimated liquidation levels within ±15% of spot, with the densest pools above and below.
  - **ETF flows:** 30 sessions of US spot ETF net flows (Farside) under the BTC daily close, plus the latest session by fund.
  - **Prediction markets:** Polymarket BTC markets that roll to the next market automatically (daily close ranges, "above" odds, weekly/monthly/yearly touch odds), CPI and Fed cuts.
  - **Fed rate odds:** next three FOMC meetings, CME FedWatch method on live fed funds futures next to Polymarket.
  - **Catalyst calendar:** FOMC, CPI, jobs, PCE, NVIDIA earnings, options expiries and this week's US releases, in the viewer's time zone.
  - **Macro and sentiment:** net liquidity, stablecoins, dollar, 10Y, equities, VIX, DVOL, dominance, options max pain.

## [0.3.3.0] - 2026-08-27

### Changed
- **Bottom indicator split into four routes** instead of one long page:
  - `/bottom_indicator` — gauge, verdict, bottom/top watch panels and "Go deeper" cards.
  - `/bottom_indicator/signals` — every signal, grouped and ranked.
  - `/bottom_indicator/cycle` — timing charts: 4-year overlay, drawdown from ATH, monthly seasonality.
  - `/bottom_indicator/valuation` — price-level charts: score-colored price, log regression bands,
    200W SMA / support band, 2-year MA multiplier.
- Shared `PageShell` (header, sticky section nav, provenance footer) and a `summary()` helper so each
  page computes the headline numbers the same way. `CycleCharts` became `CycleTimingCharts` and
  `ValuationCharts`, each still a single client boundary. Per-route `metadata` for titles/descriptions.

## [0.3.2.0] - 2026-08-27

### Added
- **Six more cycle charts on the BTC bottom/top indicator**, after a sweep of
  Into The Cryptoverse, LookIntoBitcoin, Bitbo and Checkonchain for the charts
  that actually speak to "where are we in the cycle":
  - **Drawdown from ATH** with each bear-market floor labelled (−80% / −83% /
    −77%) and stat tiles: drawdown, days since ATH, average past-bear length
    and floor.
  - **Price color-coded by cycle score** — the page's own 0–100 score painted
    onto weekly price history (Cowen's "risk" view). Backed by a new
    `data/score-history.json` of per-signal weekly scores that the daily job
    fills in as it rotates through the registry.
  - **Logarithmic regression bands** — log-log OLS trend since genesis with
    0.5 / 10 / 90 / 99.5 % residual bands (fit parameters shown under the chart).
  - **2-year MA multiplier (Investor Tool)** — 2-year MA and 5× it.
  - **Monthly returns heatmap** with per-month average and hit-rate rows
    (seasonality).
  - **ROI after halving** as a third view on the cycle overlay, plus a
    halving table.
- All charts now live behind one client boundary (`CycleCharts`) so the
  weekly data crosses the server→client boundary once.

### Changed
- `cycles.json` gained halving epochs, bear-market table, regression fit,
  monthly returns, a 2-day-sampled daily series and the 2-year MA column; cycle
  ROI series are now sampled every 2nd day (half the payload, same picture).

## [0.3.1.0] - 2026-08-27

### Added
- **Cycle charts on the BTC bottom/top indicator.** Two interactive charts
  (Benjamin Cowen–style) sit between the gauge and the signal table:
  - **4-year cycle overlay** — every cycle re-based to its bear-market low
    and drawn on one "days since the low" axis (2011 / 2015 / 2018 / 2022
    cycles), with the prior-bottom window (day 1,431 & 1,437) shaded and a
    "day N" marker on the current cycle. Toggle to *Drawdown from peak* to see
    the same cycles aligned on their tops.
  - **Support band & 200-week SMA** — weekly close with the 20W SMA / 21W EMA
    band (Bull Market Support / Bear Market Resistance) and the 200-week SMA,
    with a plain-English regime line ("above the band, +24% vs 200W") and 2y /
    4y / all ranges.
  Both are dependency-free SVG, server-rendered with a client crosshair +
  tooltip, keyboard-focusable, and backed by a `<details>` table view.
- `scripts/fetch-indicators.mjs` now also writes
  `src/app/bottom_indicator/data/cycles.json`, merging blockchain.info daily
  history (2010→) with Binance closes (2017→). Costs no bitcoin-data.com
  budget; the daily workflow commits it alongside the indicator snapshot.

## [0.3.0.1] - 2026-07-22

### Changed
- **More readable body text.** The muted gray used for project descriptions,
  section subtitles, and the intro bio darkened from `#777777` to `#595959` —
  contrast goes from ~4.4:1 (below WCAG AA) to ~7:1, with the soft retro look
  intact.
- **Easier-to-tap social icons.** The GitHub / X / LinkedIn icon links now have
  a 44px minimum tap area (the icons themselves stay 32px), meeting Apple/WCAG
  touch-target guidance on phones.

## [0.3.0.0] - 2026-07-20

### Added
- **Pixel-art critters bring the page to life.** Original, hand-built pixel
  mascots now live in the gutters of every section and on the hero's grass —
  a cat that waves back when you hover it, a dino pacing the far side, a robot
  and chick on patrol, a ghost drifting, a butterfly on a loopy flight path,
  plus a bee, fish, frog, mushroom, slime, sprout, star and UFO. About 25 in
  all, sized from tiny to large. Some come alive on a timer (walking, hopping,
  floating, fluttering, buzzing, swimming); some react to scroll (walking
  sideways, spinning, rising, peeking up on entry); and a few pop a little
  emote bubble (a heart or sparkle) when you hover them. All are decorative
  vector SVG, so they stay crisp at any size, add no image downloads, and hide
  themselves on small screens and from screen readers. Every animation freezes
  under `prefers-reduced-motion` and when printing.

## [0.2.3.1] - 2026-07-07

### Changed
- **Live BTC price in the bottom/top indicator header.** The header quote was
  a daily *close* baked into the static snapshot, so it read as a live price
  while lagging spot by hours. It's now a small client-side ticker that fetches
  a real-time spot on load and polls every 30s (Binance, falling back to
  CoinGecko — both keyless and CORS-enabled), with a pulsing **Live** dot and a
  brief green/amber tint on each up/down tick. The scoring is untouched — it
  still runs on the daily-close snapshot. If both price sources are
  unreachable the header gracefully shows the snapshot close, labelled
  "close · <date>", so it is never blank or misleading.

## [0.2.3.0] - 2026-07-07

### Changed
- **BTC Bottom Indicator → BTC Bottom & Top Indicator.** The page now reads
  the whole cycle, not just the floor:
  - **New signal: Pi Cycle Top** (111-day MA vs 2× the 350-day MA), computed
    locally from the Binance feed — the crossover that called the 2013, 2017
    and 2021 blow-off tops within days. Zero extra API budget.
  - **Signal sidedness.** Every signal now declares which extreme it can call
    (`both` / `bottom` / `top`). The headline gauge averages only the 13
    two-sided signals; one-sided specialists (Pi Cycle Bottom, Hash Ribbons,
    Pi Cycle Top) are excluded from all averages — their blind-side reading
    is noise — and carry a `bottom-only` / `top-only` badge in the table.
  - **Bottom watch / Top watch panels.** A pair of cards counting how
    many signals sit in each extreme zone (score < 20 / ≥ 80), chips naming
    the ones firing, and a distance-to-fire meter for each specialist trigger
    (all three pivot on their ratio crossing 1.00, so an approaching Pi Cycle
    cross is visible before it happens).
  - Signal blurbs rewritten to describe both extremes; page copy, metadata,
    and the projects card reframed around 0 = past bottoms, 100 = past tops.

### Fixed
- `fetch:indicators` no longer clobbers previously-good price-derived rows
  with "unavailable" when the Binance price source is temporarily unreachable
  — it keeps the prior snapshot rows (stale beats blank). The snapshot also
  refreshes name/blurb/side from the registry on every run, so copy changes
  no longer wait for a refetch.
- Tailwind's `flex` utility was silently dead on the dashboard's `<header>`,
  `<section>`, and `<footer>` elements: nes.css ships an unlayered normalize
  (`header { display: block }`) that outranks Tailwind's layered utilities.
  A scoped override restores them — this also fixes the signal-group headers,
  whose average badge had been wrapping below the title instead of sitting
  right-aligned.

## [0.2.2.0] - 2026-07-05

### Changed
- **BTC Bottom Indicator — redesigned for clarity and polish.** The bare
  "19 / 100" is replaced by a **semicircular valuation gauge** (the Fear-&-Greed
  silhouette) with a needle, so a first-time reader instantly sees *where* the
  score sits on the cheap→expensive scale. Added a plain-language **verdict**
  ("Historically cheap. At 19/100, Bitcoin sits deep in its Deep Value zone…"),
  a **consensus tally** + **conviction bar** showing how the 15 signals
  distribute across zones, and a **"how to read this"** strip — all generated
  from the live data, so they stay correct as the snapshot refreshes.
- **Valuation colour semantics.** Green = historically cheap / accumulate,
  red = expensive / distribute (was an ambiguous orange→blue temperature ramp).
  Every zone now carries a word + action so meaning never rests on colour alone.
  Zones relabelled to a valuation ladder: Deep Value / Value / Fair Value /
  Premium / Overheated (internal phase keys and thresholds unchanged).
- **Dark "control-room" theme** for the page, consistent with the site's dark
  editorial pages, and the 15 signals are now **grouped by category**
  (Valuation · On-chain / Miner stress / Price & trend models) with a
  shared-axis dot meter per row so clustering is visible at a glance.

## [0.2.1.0] - 2026-07-05

### Added
- **BTC Bottom Indicator** — six more key bottom signals, closing the three
  categories the basket was missing:
  - _Miner:_ **Puell Multiple** and **Hash Ribbons** (30d/60d hashrate SMA
    ratio) — previously no miner coverage at all.
  - _Price anchors:_ **Mayer Multiple**, **200-Week MA Ratio**, and **Pi Cycle
    Bottom**, computed locally from the existing Binance price feed (no extra
    API budget).
  - _Supply-age:_ **RHODL Ratio**, a distinct dimension from the MVRV/NUPL family.
- **Daily automatic refresh** (`.github/workflows/refresh-indicators.yml`): two
  scheduled passes a day regenerate the snapshot and commit it to `main` (which
  triggers the Vercel deploy) only when the underlying data actually changed. A
  `push` trigger also refreshes on merge so new indicators appear without
  waiting for cron.

### Changed
- `fetch:indicators` now records a `fetchedAt` per row and fetches stalest
  metrics first, skipping anything refreshed within `MIN_REFRESH_HOURS` (20h),
  so two runs cover the whole registry within bitcoin-data.com's ~8/hour and
  ~15/day free-tier caps. Added `--force` to bypass the freshness skip.
- Bottom-indicator page copy reflects the expanded on-chain + miner + price
  basket and the daily refresh cadence.

## [0.2.0.0] - 2026-07-04

### Added
- **BTC Bottom Indicator** (`/bottom_indicator`): a new on-chain dashboard that scores
  Bitcoin against a basket of valuation signals (MVRV, MVRV Z-Score, NUPL, SOPR, Reserve
  Risk, STH/LTH MVRV, Realized Price, Balanced Price). Each signal is scored 0–100 by its
  percentile across full history, with a Phase badge, 30-day change, and an orange→blue
  gradient meter. Includes an aggregate signal headline and live BTC spot price.
- `npm run fetch:indicators` script that pulls on-chain metrics from the keyless
  bitcoin-data.com API and BTC price history from Binance, computes the scores locally,
  and writes a committed snapshot (`src/app/bottom_indicator/data/indicators.json`) so the
  page renders statically with no runtime API calls.
- Homepage Projects grid now links to the BTC Bottom Indicator.

## [0.1.0.0] - 2026-07-03

### Added
- Scroll-driven motion across the home page: sections and cards rise in with a stepped, sprite-like reveal as you scroll, decorative gutter pixels drift at parallax speeds, and a chunky pixel "XP bar" fills along the top of the viewport to show reading progress.
- Dithered section transitions — the tinted Projects and Guestbook bands now fade in and out through 2x2 ordered-dither checkerboards instead of hard borders.
- Pixel grass strip along the hero's bottom edge.
- Social links (GitHub, X, LinkedIn) next to the "by Stefan Wang" byline in the hero, sized and aligned to the pixel aesthetic via a shared SocialLinks component.

### Changed
- "Say hi" section now points to X as the best place to reach me; the X/Twitter button carries the primary style.
- Footer LinkedIn mark redrawn as a chunky pixel badge matching the NES icon set; footer simplified to just the social row.
- All scroll-driven effects respect `prefers-reduced-motion` and are disabled in print rendering.

### Removed
- "made with pixels & <3" footer tagline.
