"use client";
import { useState } from "react";
import Link from "next/link";
import { exampleNetwork, examplePredictions, nodePositions, predictRoutes } from "@/lib/route";

const scenarios = [
  { label:"With observations", predictions:examplePredictions },
  { label:"Without observations", predictions:predictRoutes({...exampleNetwork,observations:[]}) }
];

export function RoutePreview(){
  const [scenario,setScenario]=useState(0),[selected,setSelected]=useState(0);
  const predictions=scenarios[scenario].predictions;
  const active=predictions[selected]??predictions[0];
  const points=active.route.map(n=>nodePositions[n].join(",")).join(" ");
  return <aside className="ed-model route-preview" aria-labelledby="route-preview-title">
    <div className="ed-model-top"><span>MODEL / UZUSKE 1.0</span><span>SYNTHETIC NETWORK</span></div>
    <h2 id="route-preview-title">Explore possible paths.</h2>
    <p className="route-preview-intro">Compare the ranking with and without observed movements.</p>
    <div className="route-preview-modes" role="group" aria-label="Observation scenario">{scenarios.map((s,i)=><button key={s.label} type="button" aria-pressed={scenario===i} onClick={()=>{setScenario(i);setSelected(0);}}>{s.label}</button>)}</div>
    <svg className="route-preview-graph" viewBox="30 30 670 410" role="img" aria-label={"Selected candidate path "+active.route.join(" to ")}>
      <g className="route-preview-edges">{exampleNetwork.edges.map(e=>{const a=nodePositions[e.source],b=nodePositions[e.target];return <line key={e.source+e.target} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}/>;})}</g>
      <polyline className="route-preview-path" points={points} fill="none"/>
      {Object.entries(nodePositions).map(([n,[x,y]])=><g key={n} className="route-preview-node" data-selected={active.route.includes(n)}><circle cx={x} cy={y} r="11"/><text x={x} y={y-17} textAnchor="middle">{n}</text></g>)}
    </svg>
    <div className="route-preview-ranking" role="group" aria-label="Ranked candidate paths">{predictions.map((p,i)=><button key={p.route.join("-")} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)} aria-label={"Candidate "+(i+1)+": "+p.route.join(" to ")}><span>0{i+1}</span><span>{p.route.join("–")}</span><strong>{(p.probability*100).toFixed(1)}%</strong></button>)}</div>
    <div className="ed-model-result" role="status"><span>SELECTED ROUTE / RELATIVE SHARE</span><strong>{(active.probability*100).toFixed(1)}%</strong><span>{active.route.join(" → ")}</span></div>
    <p>Calculated from the bundled example network. Shares are normalized within the retained Top-4 routes, not real-world prediction accuracy.</p>
    <Link className="route-preview-link" href="/technology/route-prediction">Explore the route-ranking model <span aria-hidden="true">↗</span></Link>
  </aside>;
}
