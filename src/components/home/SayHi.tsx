import { siteConfig } from "@/data/projects";
import Group from "./Group";
import { linkProps } from "./links";
import s from "./home.module.css";

export default function SayHi() {
  const { linkedin, twitter, substack } = siteConfig.socials;
  return (
    <Group id="say-hi" label="Say hi">
      <p className={s.prose}>
        Building something with AI, or want to talk about any of this? I&rsquo;m quickest to reply on{" "}
        <a href={linkedin} {...linkProps(linkedin)} className={s.link}>
          LinkedIn
        </a>{" "}
        and{" "}
        <a href={twitter} {...linkProps(twitter)} className={s.link}>
          X
        </a>
        , and I write longer pieces on{" "}
        <a href={substack} {...linkProps(substack)} className={s.link}>
          Substack
        </a>
        .
      </p>
    </Group>
  );
}
