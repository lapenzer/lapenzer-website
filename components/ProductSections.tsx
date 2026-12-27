import Link from "next/link";
import type { ReactNode } from "react";

export function ProductHero({ label, title, description, children }: { label?: string; title: string; description: string; children?: ReactNode }) {
  return (
    <section className="page-intro site-shell">
      {label && <p className="kicker">{label}</p>}
      <h1>{title}</h1>
      <p className="lead">{description}</p>
      {children && <div className="site-actions">{children}</div>}
    </section>
  );
}

export function PilotCallout({ title = "Evaluate one operation first." }: { title?: string }) {
  return (
    <section className="site-shell site-section">
      <div className="pilot-callout">
        <div><h2>{title}</h2><p>Compare completed dispatch days from one depot, fleet, or route group against your current planning baseline.</p></div>
        <Link href="/pilots" className="site-button button-on-dark">Request a Pilot</Link>
      </div>
    </section>
  );
}
