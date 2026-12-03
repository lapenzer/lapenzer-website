import type { Metadata } from "next";
import { InvestorWorkspace } from "@/components/InvestorWorkspace";
import "./terminal.css";
export const metadata: Metadata={title:"Prediction market research terminal",robots:{index:false,follow:false}};
export default function Terminal(){return <section className="shell page-hero"><p className="ed-kicker">LAPENZER / INVESTOR RESEARCH WORKSPACE</p><h1 className="display-small">Prediction market terminal.</h1><p className="lede">Read-only analysis of public Polymarket data. Market prices are not calibrated forecasts, and no trades can be placed here.</p><InvestorWorkspace mode="terminal"/></section>;}
