"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { productLinks } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="site-shell header-inner">
        <Link className="site-brand" href="/" aria-label="LAPENZER home" onClick={() => setOpen(false)}>
          <Image src="/lapenzer-logo.svg" alt="" width={35} height={31} unoptimized />
          <span>LAPENZER<span className="brand-product"> RPA</span></span>
        </Link>
        <nav className="site-navigation" aria-label="Primary">
          {productLinks.map(({ label, href }) => (
            <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <Link href="/pilots" className="site-button button-primary header-pilot">Request a Pilot</Link>
        <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      <nav id="mobile-navigation" className="mobile-navigation site-shell" aria-label="Mobile primary" hidden={!open}>
        {productLinks.map(({ label, href }) => (
          <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
        ))}
        <Link href="/pilots" className="site-button button-primary" onClick={() => setOpen(false)}>Request a Pilot</Link>
      </nav>
    </header>
  );
}
