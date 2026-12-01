"use client";
import { useState } from "react";
import Link from "next/link";
import { exampleNetwork, examplePredictions, nodePositions, predictRoutes } from "@/lib/route";
const scenarios=[
 {label:"With observations",predictions:examplePredictions},
 {label:"Without observations",predictions:predictRoutes({...exampleNetwork,observations:[]})}
];
export function RoutePreview(){
 const [scenario,setScenario]=useState(0),[selected,setSelected]=useState(0),[replay,setReplay]=useState(0),[pointerMotion,setPointerMotion]=useState(false);
 const predictions=scenarios[scenario].predictions,active=predictions[selected]??predictions[0];
 const points=active.route.map(n=>nodePositions[n].join(",")).join(" ");
 return <aside className="ed-model route-preview instrument-console" aria-labelledby="route-preview-title">
   <div className="instrument-console-top"><div><span className="instrument-live-dot" aria-hidden="true"/> UZUSKE / 1.0</div><span>SYNTHETIC NETWORK</span></div>
   <div className="instrument-console-body">
     <div className="instrument-graph-area">
       <div className="instrument-graph-head"><div><p>FIG. 01 / DIRECTED NETWORK</p><h2 id="route-preview-title">Explore possible paths.</h2></div><button type="button" className="instrument-replay" onClick={()=>setReplay(n=>n+1)} aria-label="Replay selected path">↻ <span>Replay</span></button></div>
       <svg className="route-preview-graph" viewBox="20 18 690 422" role="img" aria-label={"Selected candidate path "+active.route.join(" to ")}>
         <g className="route-preview-edges">{exampleNetwork.edges.map(e=>{const a=nodePositions[e.source],b=nodePositions[e.target];return <line key={e.source+e.target} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}/>;})}</g>
         <polyline className="route-preview-path instrument-path-base" points={points} fill="none"/>
         <polyline key={scenario+"-"+selected+"-"+replay} className="route-preview-path instrument-path-reveal" points={points} pathLength="1" fill="none"/>
         {Object.entries(nodePositions).map(([n,[x,y]])=><g key={n} className="route-preview-node" data-selected={active.route.includes(n)}><circle cx={x} cy={y} r="10"/><text x={x} y={y-17} textAnchor="middle">{n}</text></g>)}
       </svg>
       <div className="instrument-legend"><span><i/> Selected path</span><span><i/> Alternative edge</span><span>14 nodes / 29 directed edges</span></div>
     </div>
     <div className="instrument-controls">
       <p className="instrument-control-label">01 / OBSERVATIONS</p>
       <div className="route-preview-modes emil-segmented" role="group" aria-label="Observation scenario" data-active={scenario} data-motion={pointerMotion?"pointer":"keyboard"}>{scenarios.map((s,i)=><button key={s.label} type="button" aria-pressed={scenario===i} onClick={e=>{setPointerMotion(e.detail>0);setScenario(i);setSelected(0);}}>{s.label}</button>)}<div className="emil-segmented-layer" aria-hidden="true">{scenarios.map(s=><span key={s.label}>{s.label}</span>)}</div></div>
       <p className="instrument-observations">{scenario===0?exampleNetwork.observations.join(" → "):"No observed movements"} <span>Start A / Destination N</span></p>
       <p className="instrument-control-label">02 / RANKED CANDIDATES</p>
       <div className="route-preview-ranking" role="group" aria-label="Ranked candidate paths">{predictions.map((p,i)=><button key={p.route.join("-")} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)} aria-label={"Candidate "+(i+1)+": "+p.route.join(" to ")}><span>0{i+1}</span><span>{p.route.join("–")}</span><strong>{(p.probability*100).toFixed(1)}%</strong><span className="instrument-probability-track" aria-hidden="true"><i style={{width:(p.probability*100)+"%"}}/></span></button>)}</div>
       <div className="ed-model-result instrument-result" role="status"><span>03 / SELECTED ROUTE SHARE</span><strong>{(active.probability*100).toFixed(1)}%</strong><span>{active.route.join(" → ")}</span></div>
       <p className="instrument-disclaimer">Synthetic fixture. Shares are relative to the retained Top-4 routes, not real-world accuracy.</p>
       <Link className="route-preview-link" href="/technology/route-prediction">Explore the route-ranking model <span aria-hidden="true">↗</span></Link>
     </div>
   </div>
 </aside>;
}
