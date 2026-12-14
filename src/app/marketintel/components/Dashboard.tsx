"use client";

import Link from "next/link";
import { useCallback, useMemo, useSyncExternalStore } from "react";
import { C, ago } from "../lib/format";
import { useApi, useLiveLiquidations, useNow } from "../lib/hooks";
import { keyLevels } from "../lib/quant";
import { buildSignals, liqMagnet, liqScale, volRegime } from "../lib/signals";
import type { PulseHistory } from "../lib/track";
import type { CrossData, DerivativesData, EtfData, EventsData, MarketEvent, FedData, LiquidationData, MacroData, PolymarketData, PriceData, RealizedLiqData, VolData } from "../lib/types";
import { BiasCheck } from "./BiasCheck";
import { Calendar } from "./Calendar";
import { CrossAsset } from "./CrossAsset";
import { EtfFlows } from "./EtfFlows";
import { Liquidations } from "./Liquidations";
import { Macro } from "./Macro";
import { Positioning } from "./Positioning";
import { Predictions } from "./Predictions";
import { RealizedLiqs } from "./RealizedLiqs";
import { PriceLevels } from "./PriceLevels";
import { Pulse, SignalGrid } from "./Pulse";
import { TABS, TopBar, type Tab } from "./TopBar";
import { TrackRecord } from "./TrackRecord";
import { Volatility } from "./Volatility";
import { Section } from "./ui";

const API = "/api/marketintel";
const NO_EVENTS: MarketEvent[] = [];

const onHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const readTab = (): Tab => {
  const h = window.location.hash.slice(1);
  return TABS.some((t) => t.key === h) ? (h as Tab) : "overview";
};

/** Active tab, mirrored in the URL hash so tabs are linkable and back/forward works. */
function useTab() {
  const tab = useSyncExternalStore(onHash, readTab, () => "overview" as Tab);
  const set = useCallback((t: Tab) => {
    if (t === readTab()) return;
    window.location.hash = t;
    window.scrollTo({ top: 0 });
  }, []);
  return [tab, set] as const;
}

export function Dashboard() {
  const der = useApi<DerivativesData>(`${API}/derivatives`, 30_000);
  const liq = useApi<LiquidationData>(`${API}/liquidations`, 60_000);
  const etf = useApi<EtfData>(`${API}/etf`, 15 * 60_000);
  const poly = useApi<PolymarketData>(`${API}/polymarket`, 30_000);
  const fed = useApi<FedData>(`${API}/fed`, 2 * 60_000);
  const ev = useApi<EventsData>(`${API}/events`, 30 * 60_000);
  const mac = useApi<MacroData>(`${API}/macro`, 5 * 60_000);
  const px = useApi<PriceData>(`${API}/price`, 60_000);
  const vol = useApi<VolData>(`${API}/vol`, 60_000);
  const hist = useApi<PulseHistory>(`${API}/pulse`, 5 * 60_000);
  const lq = useApi<RealizedLiqData>(`${API}/liqs`, 60_000);
  const cross = useApi<CrossData>(`${API}/cross`, 60_000);
  const now = useNow(5000);
  // Kept here, not in the Leverage tab, so the tape keeps counting while other tabs are open.
  const liveLiqs = useLiveLiquidations();
  const [tab, setTab] = useTab();

  const signals = useMemo(
    () => buildSignals({ d: der.data, l: liq.data, e: etf.data, p: poly.data, m: mac.data, v: vol.data, px: px.data, lq: lq.data, x: cross.data }),
    [der.data, liq.data, etf.data, poly.data, mac.data, vol.data, px.data, lq.data, cross.data],
  );
  const ranked = useMemo(() => [...signals].sort((a, b) => Math.abs(b.score) - Math.abs(a.score)), [signals]);
  const spot = der.data?.price ?? liq.data?.price ?? null;
  const regime = useMemo(() => volRegime(vol.data, px.data, spot), [vol.data, px.data, spot]);
  const levels = useMemo(
    () => (px.data ? keyLevels(px.data, spot, liqMagnet(liq.data), vol.data) : []),
    [px.data, spot, liq.data, vol.data],
  );

  const feeds = [
    ["Price", px],
    ["Derivatives", der],
    ["Options", vol],
    ["Liquidations", liq],
    ["Liq. fills", lq],
    ["ETF", etf],
    ["Polymarket", poly],
    ["Fed watch", fed],
    ["Calendar", ev],
    ["Macro", mac],
    ["Cross-asset", cross],
    ["Track record", hist],
  ] as const;

  return (
    <>
      <TopBar d={der.data} tab={tab} onTab={setTab} />
      <main className="mx-auto w-[min(96%,110rem)] pb-20 pt-8">
        {tab === "overview" && (
          <>
            <Section n="01" title="Market pulse" kicker="Where the evidence points, how far BTC is likely to move, and the levels in the way. Not financial advice.">
              <Pulse signals={signals} regime={regime} spot={spot} levels={levels} />
            </Section>
            <Section n="02" title="What's driving it" kicker="Every signal behind the scores above, strongest evidence first">
              <SignalGrid signals={ranked} />
            </Section>
            <Section n="03" title="Track record" kicker="How past calls from this pulse played out">
              <TrackRecord hist={hist.data} now={now} />
            </Section>
          </>
        )}

        {tab === "trade" && (
          <Section n="01" title="Check a trade" kicker="Pick a side and a horizon: the evidence for and against, a stop, targets and what's coming up">
            <BiasCheck signals={signals} levels={levels} spot={spot} dvol={vol.data?.dvol ?? null} events={ev.data?.events ?? NO_EVENTS} now={now} />
          </Section>
        )}

        {tab === "chart" && (
          <Section n="01" title="Price & levels" kicker="Where the market is, and the levels traders are watching">
            <PriceLevels px={px.data} levels={levels} spot={spot} />
          </Section>
        )}

        {tab === "leverage" && (
          <>
            <Section n="01" title="Liquidations" kicker="Where leveraged positions get force closed">
              <Liquidations l={liq.data} spot={spot} />
              <div className="mt-4">
                <RealizedLiqs lq={lq.data} scale={liqScale(der.data)} live={liveLiqs} now={now} />
              </div>
            </Section>
            <Section n="02" title="Positioning" kicker="Binance, Bybit, OKX, Hyperliquid, Bitget, Deribit">
              <Positioning d={der.data} />
            </Section>
            <Section n="03" title="Volatility & term structure" kicker="Deribit options and futures: what vol costs, skew, and carry">
              <Volatility v={vol.data} regime={regime} />
            </Section>
          </>
        )}

        {tab === "flows" && (
          <>
            <Section n="01" title="ETF flows" kicker="US spot bitcoin ETFs, daily">
              <EtfFlows e={etf.data} />
            </Section>
            <Section n="02" title="Macro & sentiment" kicker="Liquidity, rates, dollar, risk, volatility">
              <CrossAsset x={cross.data} now={now} />
              <div className="mt-4">
                <Macro m={mac.data} />
              </div>
            </Section>
          </>
        )}

        {tab === "events" && (
          <>
            <Section n="01" title="Catalyst calendar" kicker="Fed, CPI, jobs, earnings, expiries">
              <Calendar ev={ev.data} />
            </Section>
            <Section n="02" title="Prediction markets" kicker="Polymarket. Picks up each new market automatically as old ones settle">
              <Predictions p={poly.data} spot={spot} fed={fed.data} />
            </Section>
          </>
        )}

        <footer className="mt-16 border-t pt-6 text-[0.85rem] leading-relaxed" style={{ borderColor: C.line, color: C.muted }}>
          <ul className="mb-3 flex flex-wrap gap-x-6 gap-y-1.5 text-[0.85rem]">
              {feeds.map(([name, f]) => {
                const failed = f.data?.sources.filter((s) => !s.ok).length ?? 0;
                const state = f.error && !f.data ? "down" : !f.data ? "loading" : failed ? "partial" : "ok";
                const color = state === "ok" ? C.long : state === "partial" ? "#e0a100" : state === "down" ? C.short : "#c9c8c2";
                return (
                  <li key={name} className="flex items-center gap-2">
                    <span className="flex items-center gap-2">
                      <span className="inline-block size-2 rounded-full" style={{ background: color }} />
                      {name}
                    </span>
                    <span className="mi-num text-[0.8rem]" style={{ color: C.muted }}>
                      {state === "loading" ? "…" : f.data ? ago(f.data.asOf, now) : state}
                      {failed ? `, ${failed} off` : ""}
                    </span>
                  </li>
                );
              })}
            </ul>
          Data: Binance, Bybit, OKX, Hyperliquid, Bitget, Deribit (options, futures, DVOL), Coinbase (public APIs). Farside Investors (ETF flows).
          Polymarket. ForexFactory, Federal Reserve, BLS, BEA (calendar). FRED, DefiLlama, CoinGecko, alternative.me (macro). Yahoo Finance (cross-asset, CME futures).
          The liquidation map is a model. Nothing here is financial advice.{" "}
          <Link href="/" className="underline underline-offset-4">afrodance.fun</Link>
        </footer>
      </main>
    </>
  );
}
