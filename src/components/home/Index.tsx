import { alsoMade, apps, drawnInCode, essays, museum, newsletter, siteConfig } from "@/data/projects";
import Group from "./Group";
import { ProjectRow, TextRow } from "./Row";
import s from "./home.module.css";

const LANG = { en: "EN", zh: "中文" } as const;

/** "2026-06-09" → "Jun 2026" */
function monthYear(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Everything Stefan has made, as one ledger: the apps, the newsletter and the art up front with
// their scenes at twice the size, then everything else. The three cities are one row, Drawn in
// code, which opens their page.
export default function Index() {
  return (
    <>
      <Group id="apps" label="Apps">
        <ul className={s.rows}>
          {apps.map((app) => (
            <ProjectRow key={app.title} project={app} big />
          ))}
        </ul>
      </Group>

      <Group id="newsletter" label="Newsletter">
        <ul className={s.rows}>
          <ProjectRow project={newsletter} big />
          <TextRow title="Past issues" href={newsletter.archiveUrl} meta="Archive" />
          {essays.map((essay) => (
            <TextRow
              key={essay.url}
              title={essay.title}
              href={essay.url}
              lang={essay.lang}
              meta={`${LANG[essay.lang]} · ${monthYear(essay.date)}`}
            />
          ))}
          <TextRow title="Everything I write" href={siteConfig.socials.substack} meta="Substack" />
        </ul>
      </Group>

      <Group id="art" label="Art">
        <ul className={s.rows}>
          <ProjectRow project={drawnInCode} big />
          <ProjectRow project={museum} big />
        </ul>
      </Group>

      <Group id="also-made" label="Also made">
        <ul className={s.rows}>
          {alsoMade.map((project) => (
            <ProjectRow key={project.title} project={project} />
          ))}
        </ul>
      </Group>
    </>
  );
}
