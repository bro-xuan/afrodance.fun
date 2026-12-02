import Link from "next/link";
import { siteConfig } from "@/data/projects";
import { butterfly, cat, chick, dino, robot, sprout } from "@/data/sprites";
import Sprite from "./Sprite";
import s from "./home.module.css";

// The foot of the page: the site's critters on a strip of pixel grass, standing still, and the
// small print under them. On the home page that includes the hint for the Konami code, which
// only listens there (KonamiEasterEgg), and the way back up; elsewhere, the way home.
export default function Garden({ home = false }: { home?: boolean }) {
  return (
    <footer className={s.garden}>
      <div className={s.lawn} aria-hidden="true">
        <div className={s.critters}>
          <span className={s.critter} style={{ left: "0%" }}>
            <Sprite def={robot} />
          </span>
          <span className={s.critter} style={{ left: "13%" }}>
            <Sprite def={cat} />
          </span>
          <span className={`${s.critter} ${s.flying}`} style={{ left: "27%" }}>
            <Sprite def={butterfly} />
          </span>
          <span className={s.critter} style={{ right: "22%" }}>
            <Sprite def={sprout} />
          </span>
          <span className={s.critter} style={{ right: "11%" }}>
            <Sprite def={chick} flip />
          </span>
          <span className={s.critter} style={{ right: "0%" }}>
            <Sprite def={dino} flip />
          </span>
        </div>
      </div>
      <div className={s.colophon}>
        <p>
          {siteConfig.name} · {siteConfig.owner}
        </p>
        {home ? (
          <>
            <p>
              Secret: <span className={s.secret}>↑↑↓↓←→←→BA</span>
            </p>
            <a href="#top" className={s.link}>
              Back to top ↑
            </a>
          </>
        ) : (
          <Link href="/" className={s.link}>
            ← Back home
          </Link>
        )}
      </div>
    </footer>
  );
}
