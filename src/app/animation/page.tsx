import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Garden from "@/components/home/Garden";
import Group from "@/components/home/Group";
import { dot } from "@/components/home/fonts";
import s from "@/components/home/home.module.css";
import { drawnInCode, films, siteConfig } from "@/data/projects";

const description =
  "Amsterdam, London and Berlin, drawn in code line by line: three isometric cities that sketch themselves onto the page, then take you round.";

export const metadata: Metadata = {
  metadataBase: new URL("https://afrodance.fun"),
  title: "Drawn in code · afrodance.fun",
  description,
  openGraph: {
    title: "Drawn in code",
    description,
    type: "website",
    url: "/animation",
    // Amsterdam's own share image stands in for the series.
    images: [{ url: "/animation-amsterdam/opengraph-image.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: "Drawn in code", description },
};

// The art project Drawn in code: the three cities, each with its picture, a line on what
// happens in it, and the way into its own page.
export default function Animation() {
  return (
    <div className={`${s.page} ${dot.variable}`}>
      <header className={s.masthead}>
        <Link href="/" className={s.wordmark}>
          {siteConfig.name}
        </Link>
      </header>
      <main>
        <section className={s.intro} aria-labelledby="animation-title">
          <p className={s.crumb}>
            <Link href="/#art" className={s.link}>
              ← Art
            </Link>
          </p>
          <div>
            <h1 id="animation-title" className={s.hello}>
              {drawnInCode.title}
            </h1>
            <p className={s.bio}>{drawnInCode.line}</p>
            <p className={s.note}>{drawnInCode.note}</p>
          </div>
        </section>

        {films.map((film, i) => (
          <Group key={film.title} id={film.title.toLowerCase()} label={film.title}>
            <div className={s.film}>
              <Image
                src={film.image.src}
                alt={film.image.alt}
                width={film.image.width}
                height={film.image.height}
                unoptimized
                loading={i === 0 ? "eager" : "lazy"}
                className={s.filmPicture}
              />
              <p className={s.filmCaption}>{film.caption}</p>
              <p className={s.filmMeta}>
                <span>{film.details}</span>
                <Link href={film.url} className={`${s.link} ${s.filmLink}`}>
                  Watch {film.title} →
                </Link>
              </p>
            </div>
          </Group>
        ))}

      </main>
      <Garden />
    </div>
  );
}
