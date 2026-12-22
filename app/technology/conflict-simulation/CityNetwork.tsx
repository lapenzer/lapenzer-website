"use client";

import { useRef, useState, type FormEvent } from "react";
import { cityGroups, cityNetwork, contestedStep, estimateRate, exampleRates, type CityRates } from "@/lib/conflict";
import styles from "./conflict.module.css";

const views = [
  ["prior", "Before the result"],
  ["falls", "A falls"],
  ["holds", "A holds"],
] as const;
const outcomes = [
  ["b", "City B"],
  ["c", "City C"],
  ["d", "City D"],
  ["cascade", "At least two of B, C, D"],
] as const;
type View = typeof views[number][0];
const hybridRate = contestedStep().row[3];

function pct(p: number) {
  if (p > 0 && p < .00005) return "<0.01%";
  if (p > .99995 && p < 1) return ">99.99%";
  return Number((100 * p).toFixed(2)) + "%";
}

function difference(p: number) {
  const points = Number((100 * p).toFixed(2));
  return (points > 0 ? "+" : "") + points + (Math.abs(points) === 1 ? " point" : " points");
}

function City({ name, chance, x, y }: { name: string; chance: number; x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <circle r="49" fill="#152832" stroke="#415963" strokeWidth="3" />
    <circle r="49" fill="none" stroke={name === "A" ? "#ff9578" : "#a5e5d5"}
      pathLength="100" strokeDasharray={`${chance * 100} 100`} strokeWidth="4" transform="rotate(-90)" />
    <text y="-9" fontSize="13" fill="#c6d7da" letterSpacing="1.2">CITY {name}</text>
    <text y="18" fontSize="20" fill="#fffaf0" fontFamily="Georgia,serif">{pct(chance)}</text>
  </g>;
}

function NetworkDiagram({ a, b, c, d }: { a: number; b: number; c: number; d: number }) {
  return <svg className={styles.diagram} viewBox="0 0 470 313" role="img"
    aria-label={`Probability of a change of control by checkpoint. A ${pct(a)} at step one. B ${pct(b)} and C ${pct(c)} at step two. D ${pct(d)} at step three. A influences B and C, which in turn influence D.`}
    textAnchor="middle">
    <defs>
      <marker id="cityArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0L7 3.5L0 7Z" fill="#91adae" />
      </marker>
    </defs>
    <g fill="#abc6c7" fontSize="12" letterSpacing="1.7">
      {[66, 235, 404].map((x, i) => <text key={x} x={x} y={18}>STEP 0{i + 1}</text>)}
    </g>
    <g stroke="#7d9b9e" strokeWidth="1.7" fill="none" markerEnd="url(#cityArrow)">
      <path d="M114 145L183 113" /><path d="M114 191L183 223" />
      <path d="M283 112L352 144" /><path d="M283 224L352 192" />
    </g>
    <City name="A" chance={a} x={66} y={168} />
    <City name="B" chance={b} x={235} y={90} />
    <City name="C" chance={c} x={235} y={246} />
    <City name="D" chance={d} x={404} y={168} />
  </svg>;
}

export function CityNetwork() {
  const [rates, setRates] = useState(exampleRates);
  const [manual, setManual] = useState<number | null>(null);
  const [source, setSource] = useState<"counts" | "hybrid">("counts");
  const [view, setView] = useState<View>("prior");
  const [smoothed, setSmoothed] = useState(false);
  const [error, setError] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const countsPanel = useRef<HTMLDetailsElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const a = manual ?? (source === "counts" ? rates.a : hybridRate);
  const scenarios = cityNetwork({ ...rates, a });
  const result = scenarios[view];
  const countsName = smoothed ? "Smoothed counts" : "Outcome counts";
  const start = view === "prior" ? a : view === "falls" ? 1 : 0;

  function reset() {
    setRates(exampleRates);
    setManual(null);
    setSource("counts");
    setView("prior");
    setSmoothed(false);
    setError("");
    form.current?.reset();
  }

  function applyCounts(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const records = new FormData(event.currentTarget);
    const smoothing = records.has("smooth");
    const updated: CityRates = { ...rates };
    for (const [key, label] of cityGroups) {
      try {
        updated[key] = estimateRate(Number(records.get(key + "loss")), Number(records.get(key + "win")), smoothing);
      } catch {
        setError(`Check the row “${label}”. Each row needs at least one recorded outcome.`);
        return;
      }
    }
    setError("");
    setSmoothed(smoothing);
    setRates(updated);
    setSource("counts");
    setManual(null);
    setView("prior");
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "start" });
  }

  return <>
    <div className={styles.lab} id="calculation" ref={panel} tabIndex={-1} aria-label="Four-city scenario" role="region">
      <div className={styles.tools}>
        <div className={styles.strap}>01 / Synthetic cities</div>
        <button type="button" onClick={reset}>Reset example ↺</button>
      </div>
      <div className={styles.workspace}>
        <div className={styles.figure}>
          <div className={styles.switches} role="group" aria-label="Outcome in City A">
            {views.map(([v, label]) => <button key={v} type="button" onClick={() => setView(v)}
              aria-pressed={view === v}>{label}</button>)}
          </div>
          <NetworkDiagram a={start} {...result} />
          <div className={styles.legend}><span>Probability of a change in control</span><span>One step per link</span></div>
        </div>
        <div className={styles.results}>
          <div className={styles.controls}>
            <label htmlFor="a-risk">Initial probability that A falls</label>
            <output htmlFor="a-risk">{pct(a)}</output>
            <input id="a-risk" type="range" min="0" max="100" step="0.1" value={Number((a * 100).toFixed(1))}
              aria-valuetext={pct(a)} onChange={e => { setManual(e.target.valueAsNumber / 100); setView("prior"); }} />
            <div className={styles.sources}>
              <button type="button" aria-pressed={manual === null && source === "counts"} onClick={() => {
                setManual(null); setSource("counts"); setView("prior");
              }}>{countsName} · {pct(rates.a)}</button>
              <button type="button" aria-pressed={manual === null && source === "hybrid"} onClick={() => {
                setManual(null); setSource("hybrid"); setView("prior");
              }}>Lanchester · {pct(hybridRate)}</button>
              {manual !== null && <span>Manual</span>}
              <a href="#counts" className={styles.editLink} onClick={() => {
                if (countsPanel.current) countsPanel.current.open = true;
              }}>Edit counts ↓</a>
            </div>
          </div>
          <table className={styles.compare}>
            <caption className="sr-only">Chance that each city falls and chance of multiple changes</caption>
            <thead><tr><th scope="col">Outcome</th>{views.map(([v, label], i) =>
              <th key={v} scope="col" data-selected={v === view}>{i === 0 ? "Before" : label}</th>)}</tr></thead>
            <tbody>{outcomes.map(([key, title]) => <tr key={key}>
              <th scope="row">{title}</th>
              {views.map(([v]) => <td key={v} data-selected={v === view}>{pct(scenarios[v][key])}</td>)}
            </tr>)}</tbody>
          </table>
          <p className={styles.readout} aria-live="polite">
            {view === "prior" ? <>Before A’s result, the probability that at least two other cities fall is <strong>{pct(result.cascade)}</strong>.</> :
              <>If A {view}, the probability that at least two other cities fall is <strong>{pct(result.cascade)}</strong> ({difference(result.cascade - scenarios.prior.cascade)} from the initial estimate).</>}
            {" "}City D depends on A only through B and C.
          </p>
        </div>
      </div>
    </div>
    <section className={styles.explainer} id="outputs">
      <div>
        <p className={styles.strap}>02 / Direct and indirect influence</p>
        <h2>What changes when A falls?</h2>
      </div>
      <div>
        <p>At the first checkpoint, the side holding City A either loses control or retains it. A falls with probability <strong>{pct(a)}</strong> or holds with probability <strong>{pct(1 - a)}</strong>. At the next checkpoint, B has a <strong>{pct(rates.b1)}</strong> chance of falling in the first case and <strong>{pct(rates.b0)}</strong> in the second. Before we know what happened at A, we weight both cases.</p>
        <div className={styles.equation}>
          <span>P(B falls) = P(A falls) P(B falls | A falls) + P(A holds) P(B falls | A holds)</span>
          <strong>{pct(a)} × {pct(rates.b1)} + {pct(1 - a)} × {pct(rates.b0)} ≈ {pct(scenarios.prior.b)}</strong>
        </div>
        <p>For B, subtracting the probability when A holds from the probability when A falls gives <strong>{difference(rates.b1 - rates.b0)}</strong>. Weighting that difference by A’s initial probability gives <strong>{difference(scenarios.prior.b - rates.b0)}</strong>. Both differences are in percentage points. Each link has its own conditional probabilities. If they match, B’s estimate stays the same whichever way A goes.</p>
        <p>To describe the wider conflict, we count how often at least two of B, C and D change control by step three. Excluding A keeps its own loss out of the comparison. That probability is <strong>{pct(scenarios.falls.cascade)} if A falls</strong> and <strong>{pct(scenarios.holds.cascade)} if A holds</strong>.</p>
        <details className={styles.details}>
          <summary>How the model calculates City D and the network outcome</summary>
          <p>Fix one outcome of A. Let b and c be the probabilities that B and C fall in that branch. The example assumes they are independent given A. With that assumption, the probabilities of zero, one and two changes among B and C are</p>
          <div className={styles.equation}>
            <span>w₀ = (1 − b)(1 − c)</span>
            <span>w₁ = b(1 − c) + (1 − b)c</span>
            <span>w₂ = bc</span>
          </div>
          <p>D’s probability is w₀ × {pct(rates.d0)} + w₁ × {pct(rates.d1)} + w₂ × {pct(rates.d2)}. We treat either single loss alike. Two downstream losses already occur if both B and C fall. With exactly one loss, D must also fall, so the network probability is w₂ + w₁ × {pct(rates.d1)}.</p>
          <p>Calculate these quantities separately for each branch, then average using A’s initial probability. B and C share A, so multiplying their unconditional probabilities can distort the result. If common shocks still link B and C within each branch, estimate their joint outcomes directly.</p>
        </details>
      </div>
    </section>
    <section className={styles.explainer} id="inputs">
      <div>
        <p className={styles.strap}>03 / From observations to probabilities</p>
        <h2>How do we estimate a win or a loss?</h2>
      </div>
      <div>
        <p>Define the outcome from one side’s perspective and use the same interval throughout. In this binary example, the side holding a city wins if it retains control at the checkpoint and loses if control changes. If a record instead gives the defender a 16% chance of winning, enter 84% as the probability of a fall. That conversion requires two mutually exclusive outcomes that cover every case.</p>
        <p>In the default synthetic sample, A changed control in 160 of 1,000 cases. That gives a loss rate of 16% and a retention rate of 84%. Among the 160 losses, B later fell 80 times. Among the 840 holds, B later fell 168 times. Grouping these observations produces the two conditional estimates for B.</p>
        <details className={styles.details} id="counts" ref={countsPanel}>
          <summary>Edit wins and losses for all eight groups</summary>
          <p>Use aggregate counts for comparable simulation runs. Every row estimates a separate probability. The total for a row can differ from other rows when samples differ. All calculations stay in this browser. Applying the table replaces manual and Lanchester settings for A.</p>
          <form ref={form} onSubmit={applyCounts}>
            <table className={styles.counts}>
              <caption className="sr-only">Recorded losses and wins for each condition</caption>
              <thead><tr><th scope="col">Condition</th><th scope="col">Losses</th><th scope="col">Wins</th></tr></thead>
              <tbody>{cityGroups.map(([key, label, falls, holds]) => <tr key={key}>
                <th scope="row">{label}</th>
                <td><input name={key + "loss"} aria-label={label + " losses"} type="number" inputMode="numeric" min="0" max="9999999" step="1" required defaultValue={falls} /></td>
                <td><input name={key + "win"} aria-label={label + " wins"} type="number" inputMode="numeric" min="0" max="9999999" step="1" required defaultValue={holds} /></td>
              </tr>)}</tbody>
            </table>
            <label className={styles.check}><input type="checkbox" name="smooth" />Apply a Beta(1, 1) prior to each row</label>
            <p>With smoothing, the estimated loss probability becomes (losses + 1) / (losses + wins + 2). This reduces extreme estimates in small groups. Each row needs at least one recorded outcome.</p>
            {error && <p className={styles.error} role="alert">{error}</p>}
            <button className="btn btn-dark" type="submit">Apply counts and view network ↑</button>
          </form>
        </details>
        <h3>Building a transition table from records</h3>
        <ol className={styles.steps}>
          <li><strong>Record one observation per city and interval.</strong> Include the exercise ID, city ID, start and end times, starting state, linked cities’ starting states, context known at the start, outcome and source. Resolve duplicate reports. Keep missing observations separate from observed holds.</li>
          <li><strong>Count comparable transitions.</strong> Group records by current state and relevant neighbouring states. Divide the count reaching each next state by the group total. For a four-state model, keep stable, pressured, contested and changed control as distinct outcomes. Each row sums to one.</li>
          <li><strong>Estimate effects with more data.</strong> Fit a multinomial model using the starting state, weighted neighbouring states and projected strength. Estimate the weights on earlier cases. Compare with a model that uses the starting state alone. Sparse groups may need partial pooling.</li>
          <li><strong>Test on unseen scenarios.</strong> Reserve later periods and entire exercises for evaluation. Among forecasts near 16%, check the fraction that actually changed control. Compare mean squared probability error (the Brier score) and test multi-city outcomes separately. Repeat with alternative links and assumptions.</li>
        </ol>
      </div>
    </section>
  </>;
}
