import Link from "next/link";
import { PilotCallout, ProductHero } from "@/components/ProductSections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "API & Integrations",
  "Review LAPENZER RPA interfaces, the local route-ranking API, distance matrix inputs, and pilot integration formats.",
  "/developers",
);

const matrixRequest = {
  nodes: [{ lat: 43.683, lon: -79.766 }, { lat: 43.705, lon: -79.738 }],
  travelMode: "DRIVE",
};

const optimizationRequest = {
  vehicles: [{ id: "truck-1", depot: "depot", capacityUnits: 16, shiftEndMinutes: 210 }],
  stops: [
    { id: "A", demandUnits: 4, serviceMinutes: 12, windowMinutes: [15, 60] },
    { id: "B", demandUnits: 3, serviceMinutes: 14, windowMinutes: [25, 83] },
  ],
};

const optimizationResponse = {
  routes: [{
    vehicleId: "truck-1",
    stops: [
      { id: "A", etaRangeMinutes: [20, 32], missedWindowRisk: 0.0 },
      { id: "B", etaRangeMinutes: [43, 70], missedWindowRisk: 0.05 },
    ],
  }],
  unassignedStopIds: [],
};

export default function Developers() {
  return (
    <>
      <ProductHero
        title="API & Integrations"
        description="Review the inputs and outputs for connecting travel times, route forecasts, and dispatch decisions to transportation software."
      >
        <Link className="site-button button-primary" href="/pilots">Discuss an integration</Link>
        <Link className="site-button button-secondary" href="/developers/research">Explore RPA research</Link>
      </ProductHero>

      <section className="site-shell site-section integration-list">
        <article className="integration-row">
          <div>
            <p className="kicker">Proposed pilot interface</p>
            <h2>Route Optimization API</h2>
            <p>Supply vehicles, depots, service times, capacity, and time windows. A pilot integration can return stop sequences, ETA ranges, late-arrival probabilities and unassigned jobs. Times here are minutes after the 8:00 AM dispatch start.</p>
          </div>
          <div className="code-examples">
            <div><h3>Illustrative request</h3><pre><code>{JSON.stringify(optimizationRequest, null, 2)}</code></pre></div>
            <div><h3>Illustrative response</h3><pre><code>{JSON.stringify(optimizationResponse, null, 2)}</code></pre></div>
          </div>
        </article>
        <article className="integration-row">
          <div>
            <p className="kicker">Implemented research adapter</p>
            <h2>Distance Matrix API</h2>
            <p>Distances and travel times between stops can feed an optimizer. The RPA lab’s provider adapter accepts 2–20 latitude and longitude pairs and returns origin and destination indexes, distance in metres, duration in seconds, and source information when the routing provider is configured.</p>
          </div>
          <div className="code-examples">
            <h3>Example adapter request</h3>
            <pre><code>{`POST /api/rpa/google/route-matrix\n\n${JSON.stringify(matrixRequest, null, 2)}`}</code></pre>
          </div>
        </article>
        <article className="integration-row">
          <div>
            <p className="kicker">Runnable local evaluation</p>
            <h2>Route Prediction API</h2>
            <p>The UZUSKE download includes a local HTTP service. It accepts the graph, origin, destination, edge weights, and recent observations as JSON and returns a ranking of candidate paths.</p>
            <Link className="text-action" href="/developers/research#local-evaluation">Read the local evaluation instructions <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="code-examples">
            <h3>Local HTTP example</h3>
            <pre><code>{`python uzuske.py serve --port 8080\ncurl --json @examples/network.json http://127.0.0.1:8080/predict`}</code></pre>
          </div>
        </article>
      </section>

      <PilotCallout title="Scope the integration around your current planner." />
    </>
  );
}
