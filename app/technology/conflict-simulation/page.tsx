import type { Metadata } from "next";
import Link from "next/link";
import { Collaboration } from "@/components/Collaboration";
import { ConflictExample } from "@/components/ModelExample";
import { baseMatrix, contestedStep, states } from "@/lib/conflict";
import { CityNetwork } from "./CityNetwork";
import styles from "./conflict.module.css";

export const metadata: Metadata = {
  title: "Strategic Warfare Markov Model",
  description: "Explore how a 16% chance of a city changing control affects linked cities, how observations set transition probabilities and how Lanchester equations enter the model.",
};

function HybridStep() {
  const { f, g, balance, row } = contestedStep();
  return <section className={styles.explainer} id="hybrid">
    <div>
      <p className={styles.strap}>04 / Lanchester equations</p>
      <h2>How does strength change the forecast?</h2>
    </div>
    <div>
      <p>Within one interval, let F and G represent two sides’ effective strengths, measured in consistent units. Time within the interval is τ. The Lanchester differential equations describe the rate at which each quantity changes. The nonnegative coefficients α and β set those rates.</p>
      <div className={styles.laws} aria-label="Lanchester differential equations">
        <span>dF/dτ = −βG</span><span>dG/dτ = −αF</span>
      </div>
      <p>Start with F = 100 and G = 90 and set α = 0.018 and β = 0.022. The initial rates are −1.98 and −1.80 units per interval. Each change affects the other rate. Taking steps of 0.05, the numerical solution after one interval is <strong>F ≈ {f.toFixed(2)} and G ≈ {g.toFixed(2)}</strong>. Stop at the first zero to keep both quantities nonnegative.</p>
      <p>To turn this result into a probability, start with a contested city. The example assigns a base distribution across four possible next states. A balance term z shifts the relative weights. Dividing each weight by their sum gives the next-state probabilities.</p>
      <div className={styles.equation}>
        <span>z = (G − F) / max(1, F + G) ≈ {balance.toFixed(4)}</span>
        <span>weight(k) = base(k) × exp(kz)</span>
        <span>P(next state = k) = weight(k) / Σⱼ weight(j)</span>
      </div>
      <table className={styles.rowTable}>
        <caption className="sr-only">One-step distribution for a contested city under illustrative assumptions</caption>
        <thead><tr><th scope="col">Next state</th><th scope="col">Base</th><th scope="col">With strength</th></tr></thead>
        <tbody>{states.map((state, k) => <tr key={state}>
          <th scope="row">{k} · {state}</th><td>{(baseMatrix[2][k] * 100).toFixed(0)}%</td><td>{(row[k] * 100).toFixed(2)}%</td>
        </tr>)}</tbody>
      </table>
      <p>The probability of a change in control moves from 17% to <strong>{(100 * row[3]).toFixed(2)}%</strong>. Select <a href="#calculation">Lanchester in the network</a> to use that value for A. The four-city example groups the other three states under “holds”. The closeness to the default 16% count estimate is incidental. The example fixes context at 0.35 and neighbour exposure at zero so that only strength shifts the base weights.</p>
      <details className={styles.details}>
        <summary>From the differential equations to the next Markov state</summary>
        <p>For constant coefficients, differentiating αF² − βG² gives 2αF(−βG) − 2βG(−αF) = 0. The continuous solution preserves this quantity up to the first zero. The browser uses Euler steps, so numerical results are approximate.</p>
        <p>In the research model, Sᵢ is a city’s current state, xᵢ represents known context and Lᵢ contains the projected strengths, log ratio and fractional changes. Each directed link from j to i can carry a distinct weight. A score for each possible state k combines these terms.</p>
        <div className={styles.equation}>
          <span>ηᵢ(k) = a(Sᵢ,k) + bₖᵀxᵢ + cₖᵀLᵢ + Σⱼ wⱼᵢₖ φ(Sⱼ)</span>
          <span>P(Sᵢ′ = k) = exp(ηᵢ(k)) / Σᵣ exp(ηᵢ(r))</span>
        </div>
        <p>Here φ encodes a neighbour’s state. The softmax equation normalizes the scores. The joint state includes all city states, current strengths and relevant context. Given this information, the Markov assumption lets the simulator draw the next state using only the current one. The sampled state determines the next interval’s coefficients. If duration matters, include time in the current state as well.</p>
      </details>
    </div>
  </section>;
}

export default function ConflictSimulation() {
  return <div className={styles.page}>
    <div className="shell">
      <section id="question" className={styles.hero}>
        <Link className={styles.strap} href="/technology">← Technology / 03</Link>
        <div className={styles.intro}>
          <h1>Strategic Warfare<br />Markov Model</h1>
          <p>If City A has a <strong>16% chance of falling</strong>, what changes for its neighbours? Compare both outcomes, then follow their effects across a fictional network over three intervals.</p>
        </div>
        <nav className={styles.nav} aria-label="On this page">
          <a href="#calculation">City network ↓</a>
          <a href="#outputs">Conditional probability ↓</a>
          <a href="#inputs">Win and loss data ↓</a>
          <a href="#hybrid">Lanchester equations ↓</a>
          <a href="#worked-example">Monte Carlo simulation ↓</a>
          <a href="#evidence">Research ↓</a>
        </nav>
      </section>
      <div id="technical-explanation">
        <CityNetwork />
        <HybridStep />
      </div>
      <section id="worked-example" className={styles.simulation}>
        <div className={styles.explainer}>
          <div>
            <p className={styles.strap}>05 / Monte Carlo simulation</p>
            <h2>How does the conflict evolve over time?</h2>
          </div>
          <div>
            <p>The four-city calculation above follows three checkpoints exactly. This separate simulation lets six regions change repeatedly over twelve intervals. Each region can become stable, pressured, contested or change control. At every step, all regions draw from probabilities based on the same preceding network state.</p>
            <p>Move the interval slider to compare the most common state on the map with the full distribution for Region B. Enable continuous strength to include Lanchester feedback. Each bar summarizes 512 runs. Reusing the seed makes each setting reproducible.</p>
          </div>
        </div>
        <ConflictExample />
      </section>
      <section id="evidence" className={styles.explainer}>
        <div><p className={styles.strap}>06 / Evidence and sources</p><h2>What the results mean</h2></div>
        <div>
          <p>Both demonstrations use synthetic inputs. The 16% starting probability, network links and coefficient values illustrate the mathematics. The manuscripts provide no historical fit or measured forecasting accuracy. A shared external shock can move several cities together, so a difference between branches alone cannot establish causation.</p>
          <p>Repeated runs measure variation under the chosen assumptions. To assess uncertainty in fitted probabilities, draw new parameters from their estimated distribution for each run and compare results across alternative network structures.</p>
          <Link className="text-link small" href="/research/conflict-simulation">Read the research and download both manuscripts ↗</Link>
        </div>
      </section>
    </div>
    <Collaboration />
  </div>;
}
