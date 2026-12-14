import { C, price } from "../lib/format";
import { composite, HORIZONS, NO_EDGE, type Horizon, type Signal, type volRegime } from "../lib/signals";
import type { Level } from "../lib/quant";
import { LeanChip, Skeleton } from "./ui";

type Regime = ReturnType<typeof volRegime>;

const scoreColor = (s: number) => (s >= 0.2 ? C.long : s <= -0.2 ? C.short : C.neutral);

/** Diverging meter, −1 … +1, filled from the centre. */
function Meter({ score, h = 6, color }: { score: number; h?: number; color?: string }) {
  const s = Math.max(-1, Math.min(1, score));
  return (
    <div className="relative w-full rounded-full" style={{ height: h, background: "#efeee9" }} aria-hidden>
      <div
        className="absolute top-0 rounded-full"
        style={{
          height: h,
          left: s >= 0 ? "50%" : `${50 + s * 50}%`,
          width: `${Math.abs(s) * 50}%`,
          background: color ?? scoreColor(s),
        }}
      />
      <div className="absolute -top-[3px] left-1/2 w-px" style={{ height: h + 6, background: C.ink2 }} />
    </div>
  );
}

export function Pulse({ signals, regime, spot, levels }: { signals: Signal[]; regime: Regime; spot: number | null; levels: Level[] }) {
  const rows = HORIZONS.map((h) => ({ ...h, c: composite(signals, h.key) }));
  if (!signals.length || rows.every((r) => !r.c)) return <Skeleton h="16rem" />;

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Net bias, one per horizon */}
      <div className="flex flex-col rounded-xl border bg-white px-5 py-3 lg:col-span-7" style={{ borderColor: C.line }}>
        <div className="flex items-baseline justify-between gap-3 py-2">
          <span className="mi-label">Which way the signals lean</span>
          <span className="text-[0.8rem]" style={{ color: C.muted }}>−100 very bearish, +100 very bullish</span>
        </div>
        {rows.map((r) => r.c && <HorizonRow key={r.key} label={r.label} span={r.span} c={r.c} />)}
      </div>

      <div className="flex flex-col gap-4 lg:col-span-5">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border" style={{ borderColor: C.line, background: C.line }}>
          <Cell
            label="Likely close, 24h from now"
            value={regime.day !== null && spot ? `${price(spot - regime.day)} – ${price(spot + regime.day)}` : "n/a"}
            sub={regime.day !== null && spot ? `±${price(regime.day)} (±${((regime.day / spot) * 100).toFixed(1)}%). Options price about 2 in 3 odds BTC closes inside this 24h from now. ${regime.iv1 ? `From ${regime.iv1.iv.toFixed(1)}% IV (${regime.iv1.src})` : ""}` : "needs DVOL"}
          />
          <Cell
            label="Likely close, 7 days from now"
            value={regime.week !== null && spot ? `${price(spot - regime.week)} – ${price(spot + regime.week)}` : "n/a"}
            sub={regime.week !== null && spot ? `±${price(regime.week)} (±${((regime.week / spot) * 100).toFixed(1)}%). Same 2 in 3 odds, a week out. ${regime.iv7 ? `From ${regime.iv7.iv.toFixed(1)}% IV (${regime.iv7.src})` : ""}` : undefined}
          />
        </div>
        <NearLevels levels={levels} spot={spot} />
      </div>
    </div>
  );
}

/** Every read that feeds the scores, one tile each. */
export function SignalGrid({ signals }: { signals: Signal[] }) {
  if (!signals.length) return <Skeleton h="20rem" />;
  return (
    <div className="space-y-3">
      <div className="grid gap-px overflow-hidden rounded-xl border sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" style={{ borderColor: C.line, background: C.line }}>
        {signals.map((s) => (
          <div key={s.key} className="flex flex-col gap-2 bg-white p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="mi-label">{s.label}</div>
                <div className="text-[0.8rem]" style={{ color: C.muted }}>
                  {s.kind}{s.contrarian ? ", contrarian" : ""}
                </div>
              </div>
              <LeanChip lean={s.lean} />
            </div>
            <div className="mi-num text-[1.25rem] font-semibold tracking-[-0.02em]">{s.value}</div>
            <div className="flex items-center gap-2">
              <Meter score={s.score} />
              <span className="mi-num w-[2.6rem] shrink-0 text-right text-[0.8rem]" style={{ color: C.muted }}>
                {s.score > 0 ? "+" : s.score < 0 ? "−" : ""}{Math.abs(s.score * 100).toFixed(0)}
              </span>
            </div>
            <div className="text-[0.85rem] leading-snug" style={{ color: C.ink2 }}>{s.read}</div>
            <HorizonTags w={s.w} />
          </div>
        ))}
      </div>
      <p className="text-[0.85rem] leading-relaxed" style={{ color: C.muted }}>
        Each signal is scored −100 to +100 against its normal range, so a reading inside that range scores zero instead of casting
        a vote. Contrarian signals (funding, crowd positioning, sentiment, basis) count against the crowd. The tags under each
        tile show which horizons it counts toward and how heavily: ×1.5 counts three times as much as ×0.5. Taker flow and OI
        drive intraday, ETF flows and funding drive swing, trend and liquidity drive macro.
      </p>
    </div>
  );
}

/** The three nearest levels each side of spot, the ones that matter today. */
function NearLevels({ levels, spot }: { levels: Level[]; spot: number | null }) {
  if (!spot || !levels.length) return null;
  const above = levels.filter((l) => l.price > spot).sort((a, b) => a.price - b.price).slice(0, 3).reverse();
  const below = levels.filter((l) => l.price <= spot).sort((a, b) => b.price - a.price).slice(0, 3);
  const row = (l: Level) => {
    const d = (l.price / spot - 1) * 100;
    return (
      <li key={l.key} title={l.note} className="grid grid-cols-[1fr_auto_4rem] items-center gap-3 border-t py-1.5" style={{ borderColor: C.grid }}>
        <span className="truncate">{l.label}</span>
        <span className="mi-num text-right">{price(l.price)}</span>
        <span className="mi-num text-right text-[0.85rem]" style={{ color: d >= 0 ? C.longInk : C.shortInk }}>
          {d >= 0 ? "+" : "−"}{Math.abs(d).toFixed(1)}%
        </span>
      </li>
    );
  };
  return (
    <div className="flex-1 rounded-xl border bg-white px-5 py-4" style={{ borderColor: C.line }}>
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <span className="mi-label">Nearest levels</span>
        <span className="text-[0.8rem]" style={{ color: C.muted }}>full list on Chart & levels</span>
      </div>
      <ul className="text-[0.95rem]">
        {above.map(row)}
        <li className="mi-num grid grid-cols-[1fr_auto_4rem] gap-3 border-t py-1.5 font-semibold" style={{ borderColor: C.ink, background: "#f7f7f4" }}>
          <span>Spot</span>
          <span className="text-right">{price(spot)}</span>
          <span />
        </li>
        {below.map(row)}
      </ul>
    </div>
  );
}

function Cell({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="flex flex-col gap-1 bg-white p-4">
      <span className="mi-label">{label}</span>
      <span className="mi-num text-[1.3rem] font-semibold tracking-[-0.02em]">{value}</span>
      {sub && <span className="text-[0.8rem] leading-snug" style={{ color: C.muted }}>{sub}</span>}
    </div>
  );
}

type Comp = NonNullable<ReturnType<typeof composite>>;

function HorizonRow({ label, span, c }: { label: string; span: string; c: Comp }) {
  const color = c.net >= NO_EDGE ? C.longInk : c.net <= -NO_EDGE ? C.shortInk : C.ink;
  return (
    <div className="flex flex-col gap-2 border-t py-3" style={{ borderColor: C.line }}>
      <div className="flex items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <span className="text-[1rem] font-semibold">{label}</span>
          <span className="text-[0.8rem]" style={{ color: C.muted }}>{span}</span>
        </div>
        <span className="text-[0.8rem]" style={{ color: C.muted }}>{c.count} signals</span>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="mi-num w-[3.6rem] shrink-0 text-[2rem] font-semibold leading-none tracking-[-0.04em]" style={{ color }}>
          {c.net > 0 ? "+" : c.net < 0 ? "−" : ""}{Math.abs(c.net).toFixed(0)}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="text-[0.95rem] font-medium">{c.label}</span>
          <Meter score={c.net / 100} h={8} color={c.net >= NO_EDGE ? C.long : c.net <= -NO_EDGE ? C.short : C.neutral} />
        </div>
      </div>
      <div className="text-[0.85rem] leading-snug" style={{ color: C.ink2 }}>
        <span className="mi-num font-semibold" style={{ color: C.longInk }}>{c.bull.length}</span> bullish,{" "}
        <span className="mi-num font-semibold" style={{ color: C.shortInk }}>{c.bear.length}</span> bearish
        {c.agree !== null && <>, {(c.agree * 100).toFixed(0)}% agree{c.agree < 0.65 ? " (low conviction)" : ""}</>}
        {c.drivers.length > 0 && (
          <span style={{ color: C.muted }}>
            . Driven by{" "}
            {c.drivers.map((d, i) => (
              <span key={d.key}>
                {i > 0 && ", "}
                <span className="font-medium" style={{ color: d.score > 0 ? C.longInk : C.shortInk }}>{d.label.split(",")[0]}</span>
              </span>
            ))}
          </span>
        )}
      </div>
    </div>
  );
}

const SHORT: Record<Horizon, string> = { intraday: "Intraday", swing: "Swing", macro: "Macro" };

/** Which horizons a read counts toward, and how heavily. */
function HorizonTags({ w }: { w: Signal["w"] }) {
  return (
    <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
      {HORIZONS.filter((h) => (w[h.key] ?? 0) > 0).map((h) => (
        <span
          key={h.key}
          className="mi-num rounded px-1.5 py-0.5 text-[0.8rem]"
          style={{ background: C.grid, color: C.ink2 }}
          title={`Weight ${w[h.key]} in the ${SHORT[h.key].toLowerCase()} score`}
        >
          {SHORT[h.key]} ×{w[h.key]}
        </span>
      ))}
    </div>
  );
}
