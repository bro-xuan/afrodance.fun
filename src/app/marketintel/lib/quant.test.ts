import { describe, expect, it } from "vitest";
import { horizonIv, ordinal, percentileRank } from "./quant";
import type { ExpiryVol, VolData } from "./types";

describe("percentileRank", () => {
  const xs = Array.from({ length: 100 }, (_, i) => i);
  it("ranks a value within its history", () => {
    expect(percentileRank(xs, 89.5)).toBeCloseTo(0.9);
    expect(percentileRank(xs, -1)).toBe(0);
    expect(percentileRank(xs, 1000)).toBe(1);
  });
  it("needs at least 10 points", () => {
    expect(percentileRank([1, 2, 3], 2)).toBeNull();
  });
});

describe("ordinal", () => {
  it.each([[0.01, "1st"], [0.02, "2nd"], [0.03, "3rd"], [0.11, "11th"], [0.12, "12th"], [0.13, "13th"], [0.21, "21st"], [0.93, "93rd"], [1, "100th"]])("%s → %s", (p, s) => {
    expect(ordinal(p)).toBe(s);
  });
});

describe("horizonIv", () => {
  const DAY = 86_400_000;
  const now = 1_800_000_000_000;
  const exp = (code: string, days: number, atmIv: number | null): ExpiryVol =>
    ({ code, t: now + days * DAY, days, forward: null, atmIv, rr25: null, fly25: null, basisAnn: null, oiBtc: 0 });
  const vol = (expiries: ExpiryVol[], dvol: number | null = 40) => ({ dvol, expiries }) as unknown as VolData;

  it("interpolates total variance between the bracketing expiries", () => {
    const r = horizonIv(vol([exp("A", 1, 30), exp("B", 3, 34)]), 2, now)!;
    // w = 0.09·1 + (0.1156·3 − 0.09)·0.5 = 0.2184 over 2 days → σ ≈ 33.0%
    expect(r.iv).toBeCloseTo(Math.sqrt(0.2184 / 2) * 100, 6);
    expect(r.src).toBe("A/B");
  });
  it("returns the expiry's own IV when the horizon lands on it", () => {
    expect(horizonIv(vol([exp("A", 1, 30), exp("B", 7, 33)]), 7, now)!.iv).toBeCloseTo(33, 6);
  });
  it("is flat beyond either end and skips expiries under 12h out", () => {
    expect(horizonIv(vol([exp("X", 0.2, 80), exp("A", 2, 31)]), 1, now)).toEqual({ iv: 31, src: "A" });
    expect(horizonIv(vol([exp("A", 2, 31)]), 30, now)).toEqual({ iv: 31, src: "A" });
  });
  it("falls back to DVOL without usable expiries", () => {
    expect(horizonIv(vol([exp("A", 2, null)], 38), 1, now)).toEqual({ iv: 38, src: "DVOL" });
    expect(horizonIv(vol([], null), 1, now)).toBeNull();
  });
});
