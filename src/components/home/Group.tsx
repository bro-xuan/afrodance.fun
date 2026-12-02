import type { ReactNode } from "react";
import s from "./home.module.css";

/**
 * One group of the ledger: its name in the margin (above the rows on a narrow screen), and what
 * belongs to it on the right.
 */
export default function Group({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={s.group}>
      <h2 id={`${id}-title`} className={s.label}>
        {label}
      </h2>
      <div className={s.groupBody}>{children}</div>
    </section>
  );
}
