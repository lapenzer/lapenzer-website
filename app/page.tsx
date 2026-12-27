import Link from "next/link";
import { FleetPreview } from "@/components/FleetDemo";
import { PilotCallout } from "@/components/ProductSections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Route Optimization for Fleets",
  "LAPENZER RPA supports multi-stop route planning, delivery-window risk forecasting and fleet dispatch evaluation.",
  "/",
);

const capabilities = [
  {
    href: "/route-optimization",
    title: "Route Optimization",
    description: "Compare stop orders and vehicle assignments with the fleet, capacity, delivery windows, and shift limits you already have.",
    link: "Explore route planning",
  },
  {
    href: "/fleet-routing-dispatch",
    title: "Fleet Routing & Dispatch",
    description: "Review the current plan, identify time-sensitive stops, and compare changes before releasing routes.",
    link: "See the dispatch workflow",
  },
  {
    href: "/eta-forecasting",
    title: "ETA Forecasting",
    description: "Give dispatchers an arrival range and an estimate of which stops are likely to miss their promised windows.",
    link: "Explore ETA and lateness risk",
  },
];

export default function Home() {
  return (
    <>
      <section className="site-shell home-hero">
        <div className="hero-copy">
          <p className="kicker">LAPENZER Route Prediction Algorithm</p>
          <h1>Route Optimization for Fleets</h1>
          <p className="lead">Plan multi-stop routes, forecast the risk of missed delivery windows, and compare dispatch decisions before trucks leave.</p>
          <div className="site-actions">
            <Link href="/pilots" className="site-button button-primary">Request a Pilot</Link>
            <Link href="/route-optimization#planning-example" className="site-button button-secondary">See a Route Planning Example</Link>
          </div>
          <p className="hero-audience">For dispatch teams, freight carriers, 3PLs, and transportation software teams.</p>
        </div>
        <FleetPreview />
      </section>

      <section className="capabilities-band">
        <div className="site-shell site-section">
          <div className="section-heading">
            <h2>Plan the route. Check the delivery windows.</h2>
            <p>Compare what each schedule requires and where dispatch has time to intervene.</p>
          </div>
          <div className="capability-grid">
            {capabilities.map(({ href, title, description, link }) => (
              <article className="capability-card" key={href}>
                <h3>{title}</h3><p>{description}</p>
                <Link href={href} className="text-action">{link}<span aria-hidden="true"> ↗</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-shell site-section explanation">
        <div className="section-heading"><h2>From route prediction to a dispatch decision.</h2></div>
        <div className="workflow-list">
          <article><h3>Provide the plan</h3><p>Start with stops, delivery windows, service times, vehicle availability, and the original dispatch schedule.</p></article>
          <article><h3>Estimate the risk</h3><p>RPA estimates travel-time uncertainty. A fleet pilot measures how forecasts compare with actual arrival times.</p></article>
          <article><h3>Compare assignments</h3><p>An optimizer uses those forecasts and fleet constraints to compare stop orders and vehicle assignments.</p></article>
        </div>
      </section>

      <PilotCallout />
    </>
  );
}
