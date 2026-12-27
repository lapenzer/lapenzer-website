import Link from "next/link";
import { ProductHero } from "@/components/ProductSections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Route Prediction Research and Local Evaluation",
  "Explore the LAPENZER RPA research lab, synthetic route-ranking tests and downloadable local evaluation package.",
  "/developers/research",
);

export default function RpaResearch() {
  return (
    <>
      <ProductHero
        title="Route Prediction Algorithm research"
        description="Inspect how LAPENZER RPA ranks candidate paths and how its research interfaces represent uncertainty."
      />
      <section className="site-shell site-section integration-list">
        <article className="integration-row">
          <div>
            <h2>RPA research lab</h2>
            <p>The research workspace generates synthetic graphs, ranks feasible paths, and displays uncertainty estimates. Live provider-derived graphs depend on the configured routing provider. Evaluate the results against held-out trips before using them in a fleet operation.</p>
          </div>
          <div className="resource-actions">
            <Link className="site-button button-primary" href="/rpa">Open the RPA research lab</Link>
            <Link className="site-button button-secondary" href="/laboratory/rpa">Open the synthetic simulator</Link>
          </div>
        </article>
        <article className="integration-row" id="local-evaluation">
          <div>
            <h2>UZUSKE local evaluation</h2>
            <p>The original Python package ranks loop-free paths on a weighted graph. Its reported shares are normalized over the returned paths. The project cross-checks the JavaScript and Python outputs on a synthetic fixture.</p>
            <div className="site-actions"><a href="/downloads/uzuske-1.0.zip" className="text-action">Download the local package (ZIP)</a><a href="/downloads/route-framework.tex" className="text-action">Read the research manuscript (TeX)</a></div>
          </div>
          <div className="code-examples">
            <h3>Run the included fixture</h3>
            <pre><code>{`python uzuske.py version\npython uzuske.py run examples/network.json --json`}</code></pre>
          </div>
        </article>
      </section>
    </>
  );
}
