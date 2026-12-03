import type { Metadata } from "next";
import Link from "next/link";
import { CorporateAchievements } from "@/components/CorporateAchievements";

export const metadata: Metadata = {
  title: "Paid commercial pilots",
  description: "Evaluate LAPENZER predictive spatial intelligence on authorized customer data. Scoped 4–6 week paid pilots starting at CAD $5,000.",
  alternates: { canonical: "/pilots" },
};

const useCases = [
  ["Mobility data completion", "Estimate plausible intermediate movement between observed locations, with uncertainty explicitly reported. Evaluate against held-out observations."],
  ["Transportation intelligence", "Assess candidate route or next-movement predictions against historical journeys and existing operational baselines."],
  ["Commercial visitation forecasting", "Evaluate aggregate visitation patterns and geographic demand using authorized commercial datasets."],
];
const phases = [
  ["Scope", "Agree on the business question, dataset permissions, baseline and measurable success criteria."],
  ["Configure", "Prepare authorized inputs and configure the existing product prototype for the agreed application."],
  ["Evaluate", "Run a bounded evaluation and compare results with the agreed baseline, including limitations and uncertainty."],
  ["Decide", "Deliver an evaluation report and demonstration, then assess whether ongoing licensing is appropriate."],
];

export default function Pilots() {
  return <>
    <section className="shell page-hero">
      <p className="ed-kicker">LAPENZER / EARLY COMMERCIAL PILOT PROGRAM</p>
      <h1 className="display-small">Validate the value of predictive intelligence.</h1>
      <p className="lede">We are accepting inquiries from commercial teams with a defined geospatial, mobility or transportation analytics problem. Evaluate our existing mathematical software prototypes against your own authorized datasets before committing to ongoing licensing.</p>
      <div className="ed-actions"><Link className="ed-primary" href="/contact">Apply for a paid pilot ↗</Link><Link className="ed-link" href="/technology/route-prediction">Explore route prediction →</Link></div>
    </section>
    <section className="shell ed-section">
      <div className="ed-section-head"><div><p className="ed-kicker">01 / COMMERCIAL TERMS</p><h2>A defined scope. A measurable outcome.</h2></div><p>Final pricing, timeline, data access, acceptance criteria and payment terms are agreed in writing before work begins.</p></div>
      <div className="ed-resource-grid">
        <article className="ed-resource"><h3>From CAD $5,000</h3><p>Indicative fixed-scope pilot fee, depending on the application and data requirements.</p></article>
        <article className="ed-resource"><h3>4–6 weeks</h3><p>Typical target duration after scope approval and receipt of suitable authorized data.</p></article>
        <article className="ed-resource"><h3>50% upfront</h3><p>Proposed deposit at signing, with the remaining balance according to the agreed statement of work.</p></article>
      </div>
    </section>
    <section className="shell ed-section">
      <div className="ed-section-head"><div><p className="ed-kicker">02 / APPLICATIONS</p><h2>Where to start.</h2></div><p>We assess feasibility before accepting a pilot. Existing prototypes require customer-specific validation; performance improvements are not guaranteed.</p></div>
      <div className="ed-resource-grid">{useCases.map(([title,body])=><article className="ed-resource" key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>
    <CorporateAchievements />
    <section className="ed-method"><div className="shell">
      <div className="ed-section-head"><div><p className="ed-kicker">03 / PILOT PROCESS</p><h2>From data to evidence.</h2></div><p>Deliverables include a scoped prototype demonstration, a baseline comparison, documented findings and a recommendation on further deployment.</p></div>
      <div className="ed-method-grid">{phases.map(([title,body],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
    </div></section>
    <section className="shell ed-section">
      <div className="ed-section-head"><div><p className="ed-kicker">04 / CUSTOMER REQUIREMENTS</p><h2>Is your team a fit?</h2></div><p>Ideal participants have a specific business question, suitable authorized and privacy-protected data, an internal point of contact and an allocated pilot budget. Do not send confidential or personal datasets through the inquiry form.</p></div>
      <Link className="ed-primary" href="/contact">Submit a pilot inquiry ↗</Link>
    </section>
  </>;
}
