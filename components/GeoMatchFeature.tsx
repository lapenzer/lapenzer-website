"use client";
import {useState} from "react";
import Link from "next/link";
const zones=Array.from({length:25},(_,i)=>({id:String(i+1).padStart(2,"0"),score:(i*37+19)%100}));
export function GeoMatchFeature(){
 const [selected,setSelected]=useState(0);
 const zone=zones[selected];
 return <section className="shell geomatch-instrument" aria-labelledby="geomatch-feature">
  <div className="section-label"><p className="eyebrow">Featured solution / GeoMatch</p><span>GEOGRAPHIC AUDIENCE INTELLIGENCE</span></div>
  <div className="geomatch-layout"><div><h2 id="geomatch-feature" className="h2">Connect local businesses<br/>with relevant demand.</h2><p className="reading-copy">GeoMatch is a proposed geographic matching platform. It divides a city into meaningful areas, combines authorized audience insights with business information, and scores potential fit to help marketing teams plan local campaigns.</p><p className="reading-copy">Solutions can be tailored to permitted customer data, regional trends, business coverage, and advertising-platform integrations.</p><Link href="/contact" className="btn btn-dark">Discuss GeoMatch ↗</Link><p className="reading-copy">Concept and synthetic prototype. No real-world campaign performance claimed.</p></div>
  <div className="zone-console"><div className="zone-console-head"><span>GEOMATCH / CITY ZONES</span><span>ILLUSTRATIVE DATA</span></div><p className="zone-instruction">Select a synthetic zone to inspect its illustrative fit score.</p><div className="zone-grid" role="group" aria-label="Synthetic geographic zones">{zones.map((z,i)=><button key={z.id} type="button" style={{backgroundColor:"rgba(103,209,181,"+(.12+z.score/250)+")"}} aria-label={"Zone "+z.id+", illustrative score "+z.score} aria-pressed={selected===i} onClick={()=>setSelected(i)}><small>{z.id}</small><strong>{z.score}</strong></button>)}</div><div className="zone-result" role="status"><div><span>SELECTED ZONE</span><strong>{zone.id}</strong></div><div><span>ILLUSTRATIVE FIT SCORE</span><strong>{zone.score}<small>/100</small></strong></div></div><p className="zone-instruction">Fixed synthetic values from the original illustration. Not calculated campaign performance or individual location tracking.</p></div></div>
 </section>;
}
