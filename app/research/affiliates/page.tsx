import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Research Affiliate Program",
  description: "Explore the LAPENZER Research Affiliate Program: mentored, educational research in applied mathematics, computer science and applied intelligence.",
  alternates: { canonical: "/research/affiliates" },
};

const areas = [
  ["Applied mathematics", "Probability, graph theory, optimization and statistical modelling. Develop mathematical formulations and investigate their assumptions and limitations."],
  ["Computer science", "Algorithm design, computational complexity, reproducible experiments and exploratory software prototypes in isolated research environments."],
  ["Applied intelligence", "Predictive modelling, spatial intelligence and machine learning. Study uncertainty, evaluation methods and synthetic-data experiments."],
];
const stages = [
  ["Apply", "Share your academic background, research interests, country of residence and a proposed question."],
  ["Define", "Agree on an individual learning plan, mentor availability, participation terms and permitted research materials before starting."],
  ["Investigate", "Explore an educational research question at a flexible pace, with planned mentorship and opportunities to discuss findings."],
  ["Conclude", "Reflect on the methods, limitations and findings in a research summary. Eligible participants may receive a certificate of participation."],
];
const inquiry = "mailto:lapenzerparikh@gmail.com?subject=LAPENZER%20Research%20Affiliate%20Program%20-%20Expression%20of%20Interest&body=Name%3A%0ACountry%20and%20region%20of%20residence%3A%0AUniversity%20or%20academic%20background%3A%0AResearch%20interests%3A%0AProposed%20research%20question%3A%0APreferred%20availability%3A%0A";

export default function ResearchAffiliates() {
  return <>
    <section className="shell page-hero">
      <p className="ed-kicker">LAPENZER / RESEARCH AFFILIATE PROGRAM</p>
      <h1 className="display-small">Investigate.<br /><span className="muted">Develop. Discover.</span></h1>
      <p className="lede">The LAPENZER Research Affiliate Program (LRAP) is an initiative for students and independent researchers interested in applied mathematics, computational research and experimental intelligence systems. Our objective is to advance research literacy, scientific collaboration and rigorous mathematical inquiry.</p>
      <div className="ed-actions"><a className="ed-primary" href={inquiry}>Express interest ↗</a><Link className="ed-link" href="/research">Explore our research →</Link></div>
    </section>
    <section className="shell ed-section">
      <div className="ed-section-head"><div><p className="ed-kicker">01 / PROGRAM STRUCTURE</p><h2>A framework for independent inquiry.</h2></div><p>LRAP is administered by LAPENZER Corporation in Ontario, Canada, under the direction of founder Krish Parikh. Expressions of interest are invited for an initial cohort, subject to eligibility and available mentorship.</p></div>
      <div className="ed-resource-grid">
        <article className="ed-resource"><h3>12 weeks</h3><p>Indicative research period, renewable by mutual agreement. Individual learning plans define the scope and schedule.</p></article>
        <article className="ed-resource"><h3>Remote participation</h3><p>International expressions of interest are welcome, subject to local legal requirements and any academic placement approvals.</p></article>
        <article className="ed-resource"><h3>Mentored research</h3><p>Flexible educational inquiry, research discussions and feedback. No production quotas or client delivery obligations under the educational track.</p></article>
      </div>
    </section>
    <section className="shell ed-section">
      <div className="ed-section-head"><div><p className="ed-kicker">02 / RESEARCH AREAS</p><h2>Three research directions.</h2></div><p>Research questions are selected according to participant interests, available supervision, data permissions and technical feasibility.</p></div>
      <div className="ed-resource-grid">{areas.map(([title, body]) => <article className="ed-resource" key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>
    <section className="ed-method"><div className="shell">
      <div className="ed-section-head"><div><p className="ed-kicker">03 / PARTICIPANT JOURNEY</p><h2>From curiosity to evidence.</h2></div><p>Research emphasizes explicit assumptions, sound methodology, reproducibility and the communication of limitations. Publication is subject to review and agreement.</p></div>
      <div className="ed-method-grid">{stages.map(([title, body], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
    </div></section>
    <section className="shell ed-section">
      <div className="ed-section-head"><div><p className="ed-kicker">04 / PARTICIPATION PRINCIPLES</p><h2>Research with clear boundaries.</h2></div><p>Educational affiliations are distinct from employment. Each appointment requires written terms, a review of applicable employment and compensation requirements, and any necessary institutional approvals. Where work requires compensation, a separate compliant paid arrangement is required before it begins.</p></div>
      <div className="ed-resource-grid">
        <article className="ed-resource"><h3>Research integrity</h3><p>Document sources and assumptions, report results accurately, and agree on attribution, confidentiality and intellectual property before starting.</p></article>
        <article className="ed-resource"><h3>Responsible data</h3><p>Use approved public or synthetic data. No access to confidential customer data, personal tracking records or production systems is granted by affiliation.</p></article>
        <article className="ed-resource"><h3>Accurate affiliation</h3><p>Appointed participants may describe their actual research affiliation during its agreed term. Affiliation does not imply employee status, authority to represent LAPENZER, academic accreditation or guaranteed employment.</p></article>
      </div>
    </section>
    <section className="shell ed-section">
      <div className="ed-section-head"><div><p className="ed-kicker">05 / EXPRESS INTEREST</p><h2>Bring a question worth investigating.</h2></div><p>Students and independent researchers may submit a short expression of interest. Include your academic background, research interests, location and a proposed research question. Do not send confidential information, identity documents or sensitive datasets. Submission does not guarantee admission.</p></div>
      <a className="ed-primary" href={inquiry}>Contact the program ↗</a>
    </section>
  </>;
}
