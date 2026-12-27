import Link from "next/link";
import { EtaExample } from "@/components/FleetDemo";
import { PilotCallout, ProductHero } from "@/components/ProductSections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "ETA Forecasting and Delivery Time-Window Planning",
  "Review arrival ranges and missed-window risk for scheduled deliveries, and benchmark forecasts against actual fleet arrivals.",
  "/eta-forecasting",
);

export default function EtaForecasting() {
  return (
    <>
      <ProductHero
        title="ETA Forecasting and Delivery Time-Window Planning"
        description="Give planners a range of possible service times and an estimate of the chance a delivery will miss its window."
      >
        <Link className="site-button button-primary" href="/route-optimization#planning-example">See the full planning example</Link>
      </ProductHero>
      <section className="site-shell site-section split-section">
        <div className="text-panel">
          <h2>See how stop order affects a promised window.</h2>
          <p>In the synthetic example, Juniper Distribution keeps the same commitment and moves earlier in the truck’s sequence. The alternative changes the service ETA and the share of scenarios that miss the window.</p>
          <p>For a pilot, check the forecast against actual arrivals using the information dispatch had when the route was released.</p>
        </div>
        <EtaExample />
      </section>
      <PilotCallout title="Measure how early dispatch gets a warning." />
    </>
  );
}
