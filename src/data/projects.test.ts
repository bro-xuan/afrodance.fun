import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import { VISUALS } from "@/components/visuals/registry";
import { alsoMade, apps, drawnInCode, essays, films, museum, newsletter, projects } from "./projects";

const inPublic = (src: string) => new URL(`../../public${src}`, import.meta.url);

describe("projects", () => {
  it("names every project once, since the rows key on the names", () => {
    const names = projects.map((p) => p.title);
    expect(new Set(names).size).toBe(names.length);
    expect(projects).toEqual([...apps, newsletter, drawnInCode, museum, ...alsoMade]);
  });

  it("links everything on-site or over https", () => {
    const urls = [
      ...projects.flatMap((p) => (p.url ? [p.url] : [])),
      newsletter.archiveUrl,
      ...essays.map((e) => e.url),
      ...films.map((f) => f.url),
    ];
    for (const url of urls) expect(url).toMatch(/^(\/|https:\/\/)/);
  });

  it("gives every project a scene of its own", () => {
    for (const p of projects) expect(VISUALS[p.visual], p.title).toBeTypeOf("function");
    const visuals = projects.map((p) => p.visual);
    expect(new Set(visuals).size).toBe(visuals.length);
    expect(Object.keys(VISUALS).sort()).toEqual([...visuals].sort());
  });

  it("puts the apps, the newsletter and the art up front, and everything else in Also made", () => {
    expect(apps.map((a) => a.title)).toEqual(["Mora", "Predictooor", "ReferReady"]);
    expect(newsletter.url).toBe("https://www.whatpeoplemade.com");
    expect(drawnInCode.url).toBe("/animation");
    expect(films.map((f) => f.url)).toEqual(["/animation-amsterdam", "/animation-london", "/animation-berlin"]);
    expect(museum.url).toBe("https://analogcams.com");
    const index = alsoMade.map((e) => e.title);
    for (const title of ["CineGlow", "Paper Kite", "Earl", "InstaClaw", "Corporate Translator", "3D of Everything", "China Migration", "NL House Buying Tool"]) {
      expect(index).toContain(title);
    }
  });

  it("has every film's picture in public/, each described", () => {
    for (const { image } of films) {
      expect(existsSync(inPublic(image.src)), image.src).toBe(true);
      expect(image.alt.length).toBeGreaterThan(20);
    }
  });

  it("keeps the essays apart", () => {
    const urls = essays.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("sends every old afrodance.fun/paperkite link on to the same page on the agency's site", async () => {
    const paperKite = alsoMade.find((e) => e.title === "Paper Kite");
    expect(paperKite?.url).toMatch(/^https:\/\/[a-z0-9.-]+$/);
    expect(await nextConfig.redirects?.()).toContainEqual({
      source: "/paperkite/:path*",
      destination: `${paperKite?.url}/:path*`,
      permanent: true,
    });
    // Cloudflare serves a file in public/ before the Worker, and so the redirect, sees the request.
    expect(existsSync(new URL("../../public/paperkite", import.meta.url))).toBe(false);
  });
});
