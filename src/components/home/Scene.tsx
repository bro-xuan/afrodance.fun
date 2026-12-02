import { VISUALS } from "@/components/visuals/registry";
import type { ProjectVisual } from "@/types";
import s from "./home.module.css";

/**
 * A project's animated pixel scene: 96×40 picture pixels at 1×, or at 2× when `big` (the
 * projects up front). It's an illustration, so it's hidden from screen readers: the row beside
 * it says what the project is.
 */
export default function Scene({ name, big }: { name: ProjectVisual; big?: boolean }) {
  const Visual = VISUALS[name];
  return (
    <div aria-hidden="true" className={`${s.scene}${big ? ` ${s.sceneBig}` : ""}`}>
      <Visual />
    </div>
  );
}
