import Link from "next/link";
import { research } from "@/lib/research";

const milestones = [
  { value: "90.80%", label: "Historical next-node accuracy", detail: "Author-reported validation result across 87 predictions from a historical aircraft prototype; 545 labeled candidate rows. Not independently reproduced.", href: "/research/aircraft-prototype", action: "Inspect experiment" },
  { value: "14 / 29", label: "Nodes / directed edges", detail: "Reproducible synthetic route-ranking example included in the downloadable UZUSKE 1.0 evaluation package. This is a local engineering demonstration.", href: "/models/uzuske", action: "Explore evaluation build" },
  { value: "3", label: "Local execution interfaces", detail: "Python source, command-line interface and local HTTP service for inspecting and evaluating the route-ranking implementation.", href: "/developers/local", action: "View local interfaces" },
  { value: String(research.length), label: "Research archive entries", detail: "Documented mathematical frameworks and a historical implementation report, with source manuscripts and stated evidence boundaries.", href: "/research", action: "Read the research archive" },
];

export function CorporateAchievements() {
  return <section className="shell ed-section" aria-labelledby="corporate-achievements">
    <div className="ed-section-head">
      <div><p className="ed-kicker">LAPENZER / RESEARCH & ENGINEERING MILESTONES</p><h2 id="corporate-achievements">Progress you can inspect.</h2></div>
      <p>Our work spans mathematical research, executable evaluation software and documented experiments. Explore the evidence behind each milestone.</p>
    </div>
    <div className="ed-card-grid">
      {milestones.map((item)=><article className="ed-card" key={item.label}>
        <div className="ed-card-meta"><span>{item.label}</span><span>Documented milestone</span></div>
        <h3>{item.value}</h3><p>{item.detail}</p>
        <div className="ed-actions"><Link className="ed-link" href={item.href}>{item.action} <span aria-hidden="true">↗</span></Link></div>
      </article>)}
    </div>
    <p className="ed-meta">Evidence scope: historical author-reported results, research records and synthetic/local engineering demonstrations. These figures are not current operational accuracy, independently certified performance, customer outcomes or revenue metrics.</p>
    <div className="ed-actions"><Link className="ed-primary" href="/contact">Discuss a commercial evaluation ↗</Link></div>
  </section>;
}
