import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {title:"Market Intelligence Terminal",robots:{index:false,follow:false},alternates:{canonical:"/terminal"}};
export default function Moved(){return <section className="shell page-hero"><p className="ed-kicker">LAPENZER / PRODUCTS</p><h1 className="display-small">The terminal is a customer product.</h1><p className="lede">Investor relations are public. The subscription-based research workspace is being developed as a separate product.</p><div className="ed-actions"><Link className="ed-primary" href="/terminal">Market Intelligence Terminal ↗</Link><Link className="ed-link" href="/investors">Investor relations →</Link></div></section>;}
