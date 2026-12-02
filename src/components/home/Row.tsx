import type { ReactNode } from "react";
import type { Project } from "@/types";
import { linkProps } from "./links";
import Scene from "./Scene";
import s from "./home.module.css";

/** A row is a link when it has somewhere to go, and plain text when the project isn't public yet. */
function Shell({ href, className, lang, children }: { href?: string; className: string; lang?: string; children: ReactNode }) {
  return href ? (
    <a href={href} {...linkProps(href)} className={className} lang={lang}>
      {children}
    </a>
  ) : (
    <div className={className} lang={lang}>
      {children}
    </div>
  );
}

/**
 * One project: its name, what kind of thing it is, one line on what it does, and its scene.
 * `big` is for the projects up front: a scene twice the size.
 */
export function ProjectRow({ project, big }: { project: Project; big?: boolean }) {
  return (
    <li className={s.row}>
      <Shell href={project.url} className={`${s.rowLink}${big ? ` ${s.rowBig}` : ""}`}>
        <span className={s.rowText}>
          <span className={s.rowHead}>
            <span className={s.title}>{project.title}</span>
            <span className={s.kind}>{project.kind}</span>
          </span>
          <span className={s.line}>{project.line}</span>
        </span>
        <Scene name={project.visual} big={big} />
      </Shell>
    </li>
  );
}

/** A row with no picture: an essay, an archive, a link out. `meta` sits at the end of the line. */
export function TextRow({ title, href, meta, lang }: { title: string; href: string; meta: ReactNode; lang?: string }) {
  return (
    <li className={s.row}>
      <Shell href={href} className={`${s.rowLink} ${s.rowPlain}`} lang={lang}>
        <span className={s.rowHead}>
          <span className={s.title}>{title}</span>
          <span className={s.kind} lang="en">
            {meta}
          </span>
        </span>
      </Shell>
    </li>
  );
}
