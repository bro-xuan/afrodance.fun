import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import Animation from "@/app/animation/page";
import Home from "@/app/page";
import { alsoMade, apps, drawnInCode, essays, films, museum, newsletter, projects, siteConfig } from "@/data/projects";

// next/font only works inside a Next build: here the font is just its class name.
vi.mock("next/font/local", () => ({ default: () => ({ variable: "font-dot", className: "font-dot", style: {} }) }));

const html = renderToStaticMarkup(createElement(Home));
const hub = renderToStaticMarkup(createElement(Animation));
/** The text a markup string reads as: tags dropped, the entities React writes turned back. */
const words = (markup: string) =>
  markup
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ");

function at(markup: string, needle: string) {
  const i = markup.indexOf(needle);
  expect(i, needle).toBeGreaterThan(-1);
  return i;
}
const section = (id: string, next: string) => html.slice(at(html, `id="${id}"`), at(html, `id="${next}"`));
/** The row that names a project: from its link (or its block, with no link) to the end of its list item. */
function row(title: string) {
  const end = html.indexOf(`>${title.replace(/&/g, "&amp;")}<`);
  expect(end, title).toBeGreaterThan(-1);
  const start = html.lastIndexOf("<li", end);
  return html.slice(start, html.indexOf("</li>", end));
}
const scenes = (markup: string) => markup.match(/viewBox="0 0 96 40"/g)?.length ?? 0;

function checkLinks(markup: string) {
  const tags = [...markup.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag);
  for (const tag of tags) {
    const href = tag.match(/href="([^"]*)"/)?.[1] ?? "";
    if (/^https?:/.test(href)) {
      expect(tag, href).toContain('target="_blank"');
      expect(tag, href).toContain('rel="noopener noreferrer"');
    } else {
      expect(tag, href).not.toContain('target="_blank"');
    }
  }
  return tags.length;
}

describe("Home", () => {
  it("introduces Stefan, then lists the apps, the newsletter, the art, Also made and Say hi, in that order", () => {
    const intro = words(html.slice(0, at(html, 'id="apps"')));
    expect(intro).toContain(`Hi, I’m ${siteConfig.owner}.`);
    expect(intro).toContain(siteConfig.bio);
    for (const tag of siteConfig.tags) expect(intro).toContain(tag);
    for (const url of Object.values(siteConfig.socials)) expect(html.slice(0, at(html, 'id="apps"'))).toContain(`href="${url}"`);
    const order = ["apps", "newsletter", "art", "also-made", "say-hi"].map((id) => at(html, `id="${id}"`));
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it("gives every project one row: its name, what it is, one line on it, its link and its moving scene", () => {
    for (const project of projects) {
      const r = row(project.title);
      expect(words(r)).toContain(project.kind);
      expect(words(r)).toContain(project.line);
      if (project.url) expect(r).toContain(`href="${project.url}"`);
      expect(scenes(r), project.title).toBe(1);
      expect(r).toMatch(/<div aria-hidden="true" class="[^"]*scene/);
    }
    expect(scenes(html)).toBe(projects.length);
  });

  it("puts each project in its group, Mora first, and names the Also made projects only at the bottom", () => {
    const appsHtml = section("apps", "newsletter");
    const firsts = apps.map((a) => appsHtml.indexOf(`>${a.title}<`));
    expect(firsts[0]).toBeGreaterThan(-1);
    expect(firsts).toEqual([...firsts].sort((a, b) => a - b));
    expect(apps[0].title).toBe("Mora");
    expect(section("newsletter", "art")).toContain(`>${newsletter.title}<`);
    for (const p of [drawnInCode, museum]) expect(section("art", "also-made")).toContain(`>${p.title}<`);
    const above = words(html.slice(0, at(html, 'id="also-made"')));
    for (const { title } of alsoMade) expect(above).not.toContain(title);
  });

  it("sends Mora and CineGlow straight to the App Store", () => {
    for (const title of ["Mora", "CineGlow"]) {
      expect(row(title)).toMatch(/href="https:\/\/apps\.apple\.com\/app\/[a-z-]+\/id\d+"/);
      expect(words(row(title))).not.toMatch(/soon/i);
    }
  });

  it("lists the archive, both essays and Substack under the newsletter, the Chinese title marked as Chinese", () => {
    const news = section("newsletter", "art");
    expect(news).toContain(`href="${newsletter.archiveUrl}"`);
    expect(news).toContain(`href="${siteConfig.socials.substack}"`);
    for (const essay of essays) expect(news).toContain(`href="${essay.url}"`);
    expect(news).toMatch(/lang="zh"[^>]*>(?:<[^>]+>)*AI时代的MBB/);
  });

  it("keeps the three cities to one row, which opens their page", () => {
    expect(row(drawnInCode.title)).toContain('href="/animation"');
    for (const film of films) expect(html).not.toContain(`href="${film.url}"`);
  });

  it("opens outside links in a new tab without handing them the opener, and on-site links in this one", () => {
    expect(checkLinks(html)).toBeGreaterThan(20);
  });

  it("has one h1", () => {
    expect(html.match(/<h1\b/g)).toHaveLength(1);
  });
});

describe("/animation", () => {
  it("shows the three films in order, each with its picture, caption and the way into its page", () => {
    const firsts = films.map((film) => at(hub, `href="${film.url}"`));
    expect(firsts).toEqual([...firsts].sort((a, b) => a - b));
    for (const film of films) {
      expect(hub).toContain(film.image.src);
      expect(words(hub)).toContain(film.caption);
      expect(words(hub)).toContain(`Watch ${film.title}`);
    }
  });

  it("titles the page after the project, links back to the home page, and has one h1", () => {
    expect(words(hub)).toContain(drawnInCode.title);
    expect(words(hub)).toContain(drawnInCode.note);
    expect(hub).toContain('href="/"');
    expect(hub.match(/<h1\b/g)).toHaveLength(1);
    checkLinks(hub);
  });
});
