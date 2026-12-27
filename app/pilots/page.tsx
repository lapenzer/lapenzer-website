import { PilotForm } from "@/components/PilotForm";
import { ProductHero } from "@/components/ProductSections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Request a Pilot",
  "Request a fleet routing pilot and benchmark completed routes, delivery windows and warning lead time against your existing dispatch plan.",
  "/pilots",
);

export default function Pilots() {
  return (
    <>
      <ProductHero title="Request a Pilot" description="Benchmark one depot, fleet, or route group against your current dispatch plan, using the same trucks and driver hours." />
      <section className="site-shell site-section pilot-layout">
        <div className="pilot-details">
          <h2>A defined scope and a measurable outcome</h2>
          <h3>Input records</h3>
          <p>Original stop sequences, promised delivery windows, vehicle and shift constraints, and actual arrivals and service times. Use authorized records and agree on representative holdout days before evaluation.</p>
          <h3>What we measure</h3>
          <p>Compare warning lead time, missed windows per 100 scheduled stops, unassigned jobs, and driver hours. Score forecasts against actual outcomes and assess alternative plans under the same travel and service-time assumptions.</p>
          <h3>Indicative commercial terms</h3>
          <dl className="commercial-terms">
            <div><dt>Starting fee</dt><dd>CAD $5,000</dd></div>
            <div><dt>Typical duration</dt><dd>4–6 weeks</dd></div>
            <div><dt>Proposed deposit</dt><dd>50%</dd></div>
          </dl>
          <p className="subtle">Timing starts after scope approval and receipt of suitable data. Final price, payment schedule, data access, and success criteria are agreed in writing.</p>
        </div>
        <div className="pilot-enquiry" id="pilot-enquiry">
          <h2>Tell us about your fleet</h2>
          <PilotForm />
        </div>
      </section>
    </>
  );
}
