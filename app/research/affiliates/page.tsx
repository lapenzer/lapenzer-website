import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Research Affiliate Program", alternates: { canonical: "/careers/research-affiliates" }, robots: { index: false, follow: true } };
export default function ResearchAffiliateMoved() { return <section className="shell page-hero"><p className="ed-kicker">LAPENZER / CAREERS</p><h1 className="display-small">Research Affiliate Program</h1><p className="lede">The program is now located in Careers.</p><Link className="ed-primary" href="/careers/research-affiliates">Explore the program ↗</Link></section>; }
