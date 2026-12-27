import Link from "next/link";
import { FleetDemo } from "@/components/FleetDemo";
import { PilotCallout, ProductHero } from "@/components/ProductSections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Route Optimization and Multi-Stop Route Planning",
  "Compare vehicle assignments and stop orders against capacity, appointments, and shift limits in a fleet planning example.",
  "/route-optimization",
);

export default function RouteOptimization() {
  return (
    <>
      <ProductHero
        title="Route Optimization and Multi-Stop Route Planning"
        description="Compare routes that fit your delivery commitments, available vehicles, and driver hours. Start with one depot, then scope the constraints for a multi-depot fleet."
      >
        <Link className="site-button button-primary" href="#planning-example">Compare two plans</Link>
        <Link className="site-button button-secondary" href="/pilots">Request a Pilot</Link>
      </ProductHero>
      <section className="site-shell site-section product-demo-section" aria-labelledby="demo-title">
        <div className="section-heading">
          <h2 id="demo-title">One depot. Two ways to sequence eight stops.</h2>
          <p>Switch plans to see how resequencing affects missing a delivery window, driving time, and the shift, with the same trucks and load limits.</p>
        </div>
        <FleetDemo />
      </section>
      <section className="capabilities-band">
        <div className="site-shell site-section capability-grid">
          <article className="capability-card"><h2>Plan around constraints</h2><p>Provide stops, appointment windows, service durations, vehicle capacity, and shift limits. Compare how each plan assigns and orders the stops.</p></article>
          <article className="capability-card"><h2>Multi-Depot Route Planning</h2><p>Scope depot assignments, transfer cutoffs, and vehicle availability as part of a pilot. The interactive example uses a single depot.</p></article>
          <article className="capability-card"><h2>Truck Route Planning</h2><p>During pilot scoping, confirm which truck restrictions are covered by the available road data, including access, height, and weight limits.</p></article>
        </div>
      </section>
      <PilotCallout title="Test a route group from your fleet." />
    </>
  );
}
