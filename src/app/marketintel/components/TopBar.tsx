"use client";

import Link from "next/link";
import { useState } from "react";
import { C, pct, price, tzLabel, usd } from "../lib/format";
import { useLivePrice, useMounted, useNow } from "../lib/hooks";
import type { DerivativesData } from "../lib/types";

export const TABS = [
  { key: "overview", label: "Overview" },
  { key: "trade", label: "Check a trade" },
  { key: "chart", label: "Chart & levels" },
  { key: "leverage", label: "Leverage" },
  { key: "flows", label: "Flows & macro" },
  { key: "events", label: "Events & odds" },
] as const;
export type Tab = (typeof TABS)[number]["key"];

function clock(now: number, tz?: string) {
  return new Date(now).toLocaleTimeString("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export function TopBar({ d, tab, onTab }: { d: DerivativesData | null; tab: Tab; onTab: (t: Tab) => void }) {
  const live = useLivePrice();
  const now = useNow(1000);
  // Clocks use the viewer's zone, which the server can't know; render after mount.
  const mounted = useMounted();
  const px = live.price ?? d?.price ?? null;
  const open = live.open24h ?? d?.price24hAgo ?? null;
  const chg = px && open ? (px / open - 1) * 100 : null;

  // Flash the price on each tick: re-keying the span restarts a CSS fade.
  const [tick, setTick] = useState<{ px: number | null; dir: "up" | "down" | null; n: number }>({ px, dir: null, n: 0 });
  if (px !== tick.px) {
    setTick({ px, dir: tick.px === null || px === null ? null : px > tick.px ? "up" : "down", n: tick.n + 1 });
  }

  return (
    <header className="relative z-40 border-b sm:sticky sm:top-0 bg-white/90 backdrop-blur-md" style={{ borderColor: C.line }}>
      <div className="mx-auto flex w-[min(96%,110rem)] flex-wrap items-center gap-x-8 gap-y-2 py-3">
        <Link href="/marketintel" className="flex items-center gap-2.5">
          <span className="mi-live-dot" aria-hidden />
          <span className="text-[1.05rem] font-bold tracking-[-0.02em]">MARKET INTEL</span>
          <span className="mi-num rounded px-1.5 py-0.5 text-[0.8rem] font-semibold" style={{ background: C.ink, color: "#fff" }}>BTC</span>
        </Link>

        <div className="flex items-baseline gap-3">
          <span key={tick.n} className={`mi-num text-[1.6rem] font-semibold tracking-[-0.03em] ${tick.dir ? `mi-flash-${tick.dir}` : ""}`}>
            {price(px, 1)}
          </span>
          <span className="mi-num text-[0.95rem] font-medium" style={{ color: chg === null ? C.muted : chg >= 0 ? C.longInk : C.shortInk }}>
            {chg !== null && (chg >= 0 ? "▲ " : "▼ ")}
            {pct(chg)} <span style={{ color: C.muted }}>24h</span>
          </span>
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          <Mini
            label="24h range"
            value={live.low24h && live.high24h ? `${price(live.low24h)} – ${price(live.high24h)}` : "n/a"}
          />
          <Mini label="Agg. OI" value={usd(d?.totalOiUsd, 2)} />
          <Mini label="Funding 8h" value={d?.weightedFunding8h != null ? pct(d.weightedFunding8h * 100, 4) : "n/a"} />
        </div>

        <div className="ml-auto flex items-center gap-5 text-[0.8rem]" style={{ color: C.muted }}>
          {mounted && (
            <>
              <span className="mi-num">{tzLabel(now)} {clock(now)}</span>
              <span className="mi-num hidden sm:inline">New York {clock(now, "America/New_York")}</span>
            </>
          )}
          <span className="hidden md:inline">{live.src ? `live from ${live.src}` : "connecting…"}</span>
        </div>
      </div>
      <nav role="tablist" className="mx-auto flex w-[min(96%,110rem)] gap-1 overflow-x-auto text-[0.95rem] font-medium">
        {TABS.map((t) => {
          const on = t.key === tab;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onTab(t.key)}
              className="whitespace-nowrap border-b-2 px-3 pb-2.5 pt-1 transition-colors"
              style={{ borderColor: on ? C.accent : "transparent", color: on ? C.ink : C.muted }}
            >
              {t.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="leading-tight">
      <div className="mi-label">{label}</div>
      <div className="mi-num text-[0.95rem] font-semibold">{value}</div>
    </div>
  );
}
