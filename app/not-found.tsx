import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-shell page-intro">
      <h1>Page unavailable</h1>
      <p className="lead">Explore LAPENZER RPA’s current product pages.</p>
      <div className="site-actions"><Link className="site-button button-primary" href="/route-optimization">Route Optimization</Link><Link className="site-button button-secondary" href="/">Home</Link></div>
    </section>
  );
}
