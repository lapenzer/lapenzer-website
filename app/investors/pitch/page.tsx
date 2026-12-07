import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Investor Pitch", description: "LAPENZER Corporation company overview, investment thesis, commercialization strategy and illustrative financial scenarios.", alternates: { canonical: "/investors/pitch" } };
const sections = [
  {
    "title": "Company and investment thesis",
    "sections": [
      [
        "Company background",
        "LAPENZER Corporation is a Canadian mathematical research and software technology company. Its mission is to develop Canadian-owned intellectual property and translate applied mathematics into reusable commercial products."
      ],
      [
        "Core business and problem",
        "RPA Intelligence is being developed to predict probable movement through dynamic networks when destinations, constraints and decisions may be uncertain. Conventional routing typically optimizes a path to a specified destination; predictive movement modelling must additionally account for uncertain outcomes."
      ],
      [
        "Technology thesis",
        "The research distinguishes physical movement, movement governed by prescribed instructions, and autonomous context-dependent decisions. The framework is intended to support two- and three-dimensional networks with time. Potential applications include logistics, transportation, infrastructure and enterprise spatial analytics."
      ],
      [
        "Founder and team",
        "Krish Parikh leads research, algorithm development, software architecture and commercialization. His background includes mathematics, electronics, communications, software development and Canadian Armed Forces service. LAPENZER is founder-led; informal technical collaborators are not represented as employees or contracted team members."
      ],
      [
        "Development status",
        "A working research prototype is under development. The core RPA capability has an internal TRL 5 assessment; independent validation and commercial acceptance remain outstanding. The technology is independently developed using original work and publicly available research."
      ]
    ]
  },
  {
    "title": "Commercial strategy and market",
    "sections": [
      [
        "Go-to-market strategy",
        "LAPENZER targets enterprise customers with costly movement prediction and network-analysis problems. Direct outreach to operational leaders, technology partners and research organizations identifies use cases with measurable evaluation criteria. Paid feasibility studies and pilots establish baseline performance and customer-specific requirements. Successful evaluations can progress into annual software licensing, integration agreements and joint development."
      ],
      [
        "Distribution and growth",
        "Reusable core technology enables industry-specific integrations without rebuilding the underlying product. Distribution partnerships with established enterprise vendors and integrators may expand customer reach. The initial focus is commercial validation, repeatable deployment, recurring revenue and disciplined development spending."
      ],
      [
        "Industry dynamics",
        "Growth in operational data, geospatial analytics and demand for predictive decision support creates opportunities for specialized mathematical software. Procurement cycles, data access, incumbent vendors, integration costs and independent validation are material commercial constraints."
      ],
      [
        "Competitive landscape",
        "Palantir Technologies: operational intelligence and decision support. Esri: geospatial analytics and spatial modelling. Altair Engineering: simulation and optimization. FICO: mathematical decision optimization. These are adjacent competitors or potential integration partners; comparative superiority has not been independently established."
      ]
    ]
  },
  {
    "title": "Financial outlook and diligence",
    "sections": [
      [
        "Current gross sales and EBITDA",
        "Core RPA software: pre-revenue. Corporate-wide gross sales and current EBITDA have not been verified from accounting records and are available subject to confirmation. No unawarded contracts or unrelated photography income are counted as RPA sales."
      ],
      [
        "Forecast assumptions",
        "The base case assumes five $20,000 pilots, approximately $250,000 in recognized licensing revenue, $100,000 in integrations and $50,000 in distribution revenue. The accelerated case assumes faster conversion, larger engagements and distribution adoption. These are management planning scenarios, not signed contracts or guaranteed results."
      ],
      [
        "Key risks and milestones",
        "Independent technical validation, lawful access to representative datasets, conversion of pilots into paid licenses, customer acquisition and deployment readiness are the next milestones. Financing, procurement timing and partner adoption could materially affect results."
      ],
      [
        "Investor inquiries",
        "lapenzerparikh@gmail.com | https://lapenzer.com/investors\nInformational material only; not a securities offering or a promise of financial returns. December 2026."
      ]
    ]
  }
];
const pdf = "/investors/lapenzer-investor-pitch.pdf";
export default function InvestorPitch() {
  return <>
    <section className="shell page-hero">
      <p className="ed-kicker">LAPENZER / INVESTOR RELATIONS / DECEMBER 2026</p>
      <h1 className="display-small">Investor pitch.<br/><span className="muted">Canadian mathematical technology.</span></h1>
      <p className="lede">Company overview, research thesis, commercial strategy and illustrative financial scenarios for prospective investors.</p>
      <div className="ed-actions"><a className="ed-primary" href={pdf} download>Download pitch PDF ↓</a><Link className="ed-link" href="/investors">Investor relations →</Link></div>
    </section>
    {sections.map((section,index)=><section className="shell ed-section" key={section.title}>
      <div className="ed-section-head"><div><p className="ed-kicker">0{index+1} / INVESTOR BRIEF</p><h2>{section.title}</h2></div></div>
      <div className="ed-resource-grid">{section.sections.map(([title,body])=><article className="ed-resource" key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
      {index===2 && <div className="ed-resource-grid" style={{marginTop:"2rem"}}><article className="ed-resource"><p className="ed-kicker">BASE CASE / CAD</p><h3>$500,000</h3><p>Illustrative 12-month revenue forecast.</p></article><article className="ed-resource"><p className="ed-kicker">ACCELERATED CASE / CAD</p><h3>$1,500,000</h3><p>Conditional high-growth scenario; no guaranteed revenue.</p></article></div>}
    </section>)}
    <section className="shell ed-section"><div className="ed-actions"><a className="ed-primary" href={pdf} download>Download complete PDF ↓</a><a className="ed-link" href="mailto:lapenzerparikh@gmail.com?subject=LAPENZER%20Investor%20Inquiry">Contact investor relations →</a></div><p className="muted">Informational material only. Financial scenarios are illustrative and subject to validation; this is not a securities offering.</p></section>
  </>;
}
