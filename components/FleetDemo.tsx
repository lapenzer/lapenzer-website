"use client";

import { useState } from "react";
import { FleetLegend, FleetMap } from "@/components/FleetMap";
import { clock, duration, percent, results, stops, trucks, windowLabel, type PlanId, type StopId } from "@/lib/fleet-demo";

function Metrics({ plan, compact = false }: { plan: PlanId; compact?: boolean }) {
  const result = results[plan];
  return (
    <dl className={compact ? "fleet-metrics metrics-compact" : "fleet-metrics"}>
      <div><dt>Expected late stops</dt><dd>{result.expectedLate.toFixed(1)}</dd></div>
      <div><dt>Total driving time</dt><dd>{duration(result.driving)}</dd></div>
      {!compact && <div><dt>Chance of a shift overrun</dt><dd>{percent(result.shiftRisk)}</dd></div>}
      <div><dt>Unassigned stops</dt><dd>{result.unassigned.length}</dd></div>
    </dl>
  );
}

function Risk({ value }: { value: number }) {
  return <span className="risk" data-level={value >= 0.5 ? "high" : value >= 0.2 ? "medium" : "low"}>{percent(value)}</span>;
}

export function FleetPreview() {
  const plan = "initial";
  return (
    <figure className="fleet-preview">
      <figcaption className="preview-heading">
        <div><strong>Brampton dispatch preview</strong><span>Initial plan · 2 trucks · 8 stops</span></div>
        <span className="sample-label">Synthetic</span>
      </figcaption>
      <FleetMap plan={plan} />
      <FleetLegend />
      <Metrics plan={plan} compact />
    </figure>
  );
}

export function FleetDemo() {
  const [plan, setPlan] = useState<PlanId>("initial");
  const [selected, setSelected] = useState<StopId>("B");
  const result = results[plan];
  const row = result.rows.find((entry) => entry.id === selected) ?? result.rows[0];

  return (
    <div className="demo" id="planning-example">
      <div className="demo-controls">
        <div className="demo-label"><span className="sample-label">Synthetic example</span><span>1 depot · 2 trucks · 8 stops</span></div>
        <div className="plan-options" role="group" aria-label="Dispatch plan">
          <button type="button" aria-pressed={plan === "initial"} onClick={() => setPlan("initial")}>Initial plan</button>
          <button type="button" aria-pressed={plan === "alternative"} onClick={() => setPlan("alternative")}>Alternative plan</button>
        </div>
      </div>
      <Metrics plan={plan} />
      <p className="sr-only" role="status">
        {plan === "initial" ? "Initial plan" : "Alternative plan"} selected. {result.expectedLate.toFixed(1)} expected late stops, {duration(result.driving)} driving time, {result.unassigned.length} unassigned stops.
      </p>
      <div className="demo-grid">
        <div className="demo-map-panel">
          <FleetMap plan={plan} selected={row.id} onSelect={setSelected} />
          <FleetLegend />
          <div className="stop-detail" aria-live="polite">
            <strong>{stops[row.id].name}</strong>
            <div><span>Delivery window</span><b>{windowLabel(stops[row.id].window)}</b></div>
            <div><span>Service ETA range</span><b>{windowLabel(row.eta)}</b></div>
            <div><span>Missed-window risk</span><Risk value={row.lateRisk} /></div>
          </div>
        </div>

        <div className="route-schedules">
          {result.routes.map((route) => (
            <section key={route.id} className="vehicle-schedule" aria-label={trucks[route.id].label + " stop schedule"}>
              <h3><span className="legend-dot" aria-hidden="true" style={{ backgroundColor: trucks[route.id].color }} />{trucks[route.id].label}<small>{route.load}/{trucks[route.id].capacity} load units</small></h3>
              <table>
                <thead><tr><th scope="col">Stop</th><th scope="col">Window</th><th scope="col">Service ETA</th><th scope="col">Late risk</th></tr></thead>
                <tbody>
                  {route.rows.map((entry, index) => (
                    <tr key={entry.id} data-selected={row.id === entry.id}>
                      <th scope="row"><button type="button" onClick={() => setSelected(entry.id)} aria-pressed={row.id === entry.id}><span className="stop-order" aria-label={`Stop ${index + 1}`}>{index + 1}</span>{stops[entry.id].name}</button></th>
                      <td>{windowLabel(stops[entry.id].window)}</td>
                      <td>{windowLabel(entry.eta)}</td>
                      <td><Risk value={entry.lateRisk} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
        </div>
      </div>
      <details className="demo-assumptions">
        <summary>How this example is calculated</summary>
        <p>Both trucks leave at 8:00 AM, carry up to 16 load units, and have an 11:30 AM shift limit. The alternative changes the stop order within each truck, and both plans serve all eight stops.</p>
        <p>The model uses a synthetic street grid, 20 shared traffic conditions, and service-time variation at each stop. Service begins at the window opening if a truck arrives early. The ETA range shows the 10th to 90th percentile of service start. Late risk is the share of scenarios that start service after the window closes. Total driving time uses the reference traffic scenario and includes both returns to the depot.</p>
      </details>
    </div>
  );
}

export function EtaExample() {
  const before = results.initial.rows.find((row) => row.id === "B")!;
  const after = results.alternative.rows.find((row) => row.id === "B")!;
  return (
    <section className="eta-example" aria-labelledby="eta-example-title">
      <header className="eta-card-title"><div><p>Delivery window</p><h2 id="eta-example-title">{stops.B.name}</h2><strong>{windowLabel(stops.B.window)}</strong></div><span className="sample-label">Synthetic example</span></header>
      <div className="eta-compare">
        {[{ title: "Initial plan", forecast: before }, { title: "Alternative plan", forecast: after }].map(({ title, forecast }) => (
            <div className="eta-result" key={title}>
              <h3>{title}</h3>
              <dl>
                <div><dt>Reference service ETA</dt><dd>{clock(forecast.planned)}</dd></div>
                <div><dt>Service ETA range</dt><dd>{windowLabel(forecast.eta)}</dd></div>
                <div><dt>Missed-window risk</dt><dd><Risk value={forecast.lateRisk} /></dd></div>
              </dl>
            </div>
        ))}
      </div>
    </section>
  );
}
