import type { Metadata } from "next";
import Link from "next/link";
import { InvestorWorkspace } from "@/components/InvestorWorkspace";
export const metadata: Metadata={title:"Investor sign in",robots:{index:false,follow:false}};
export default function SignIn(){return <><section className="shell page-hero"><p className="ed-kicker">LAPENZER / INVESTOR ACCESS</p><h1 className="display-small">Investor sign in.</h1><p className="lede">Access the research workspace using your individually issued invitation credentials.</p><Link className="ed-link" href="/investors">← Investor relations</Link></section><section className="shell contact-section two-col"><div><h2>Invitation required</h2><p className="reading-copy">Access is issued individually by LAPENZER. Do not share your access code. <a className="text-link" href="mailto:lapenzerparikh@gmail.com?subject=Investor%20workspace%20access">Request access ↗</a></p></div><InvestorWorkspace mode="signin"/></section></>;}
