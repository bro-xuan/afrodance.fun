import KonamiEasterEgg from "@/components/KonamiEasterEgg";
import Garden from "@/components/home/Garden";
import Index from "@/components/home/Index";
import Intro from "@/components/home/Intro";
import SayHi from "@/components/home/SayHi";
import { dot } from "@/components/home/fonts";
import s from "@/components/home/home.module.css";
import { siteConfig } from "@/data/projects";

// A short letter and an index: who Stefan is, then everything he has made, one row each with
// its pixel scene. The three cities are one project in it, Drawn in code.
export default function Home() {
  return (
    <div id="top" className={`${s.page} ${dot.variable}`}>
      <header className={s.masthead}>
        <p className={s.wordmark}>{siteConfig.name}</p>
      </header>
      <main>
        <Intro />
        <Index />
        <SayHi />
      </main>
      <Garden home />
      <KonamiEasterEgg />
    </div>
  );
}
