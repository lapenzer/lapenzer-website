import Link from "next/link";
import { pilotEmail, productLinks } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <div className="footer-identity">
          <Link href="/" className="footer-brand">LAPENZER RPA</Link>
          <p>Route prediction and dispatch planning from LAPENZER Corporation in Ontario, Canada.</p>
        </div>
        <nav aria-label="Footer products" className="footer-links">
          {productLinks.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="footer-links">
          <Link href="/pilots">Request a Pilot</Link>
          <Link href="/developers/research">RPA Research</Link>
          <a href={`mailto:${pilotEmail}`}>Email LAPENZER</a>
        </div>
      </div>
      <div className="site-shell footer-bottom">© {new Date().getFullYear()} LAPENZER Corporation</div>
    </footer>
  );
}
