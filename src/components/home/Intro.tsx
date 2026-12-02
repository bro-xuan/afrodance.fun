import Image from "next/image";
import { siteConfig } from "@/data/projects";
import { linkProps } from "./links";
import s from "./home.module.css";

/** Where to find Stefan, in the order the old top bar had them, plus Substack. */
export const ELSEWHERE = [
  { label: "GitHub", href: siteConfig.socials.github },
  { label: "X", href: siteConfig.socials.twitter },
  { label: "LinkedIn", href: siteConfig.socials.linkedin },
  { label: "Substack", href: siteConfig.socials.substack },
];

// Who Stefan is, beside his pixel portrait: the first thing on the page, and all of the intro.
export default function Intro() {
  return (
    <section className={s.intro} aria-labelledby="intro-title">
      <Image
        src="/selfie-pixel.png"
        alt={`Pixel portrait of ${siteConfig.owner}`}
        width={120}
        height={120}
        unoptimized
        loading="eager"
        className={s.portrait}
      />
      <div>
        <h1 id="intro-title" className={s.hello}>
          Hi, I&rsquo;m {siteConfig.owner}.
        </h1>
        <p className={s.bio}>{siteConfig.bio}</p>
        <ul className={s.tags} aria-label="What I work on">
          {siteConfig.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <ul className={s.elsewhere} aria-label="Elsewhere">
          {ELSEWHERE.map(({ label, href }) => (
            <li key={label}>
              <a href={href} {...linkProps(href)} className={s.link}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
