import Link from "next/link";
import { FleetPreview } from "@/components/FleetDemo";
import { PilotCallout, ProductHero } from "@/components/ProductSections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Fleet Routing & Dispatch",
  "Evaluate dispatch schedules and compare changes to stop order, vehicle assignment, and departure time before release.",
  "/fleet-routing-dispatch",
);

export default function Dispatch() {
  return (
    <>
      <ProductHero
        title="Fleet Routing & Dispatch"
        description="Review the routes your team plans to release, flag the appointments most likely to be missed, and compare adjustments using the same vehicles and crews."
      >
        <Link className="site-button button-primary" href="/route-optimization#planning-example">Compare dispatch plans</Link>
      </ProductHero>
      <section className="site-shell site-section split-section">
        <div className="text-panel">
          <h2>Review a change before sending it to drivers.</h2>
          <ol className="dispatch-steps">
            <li><h3>Start with the dispatch plan</h3><p>Record assigned stops, loads, departure times, delivery windows, and the expected time at each stop.</p></li>
            <li><h3>Review the windows at risk</h3><p>Use the forecast to identify stops that need an earlier departure, a different position in the sequence, or another available vehicle.</p></li>
            <li><h3>Compare the trade-offs</h3><p>Check missed windows, unassigned stops, and expected driver hours before selecting a plan.</p></li>
          </ol>
        </div>
        <FleetPreview />
      </section>
      <PilotCallout title="Bring one dispatch workflow to a pilot." />
    </>
  );
}
