"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
const pages=[["Documentation","/developers/docs"],["Models","/models"],["API","/developers/api"],["Local","/developers/local"],["Examples","/developers/examples"]];
export function DocsShell({children}:{children:React.ReactNode}) {
 const path=usePathname();
 return <div className="shell docs-layout"><aside className="docs-nav"><p className="eyebrow">DEVELOPER RESOURCES</p><nav aria-label="Developer documentation">{pages.map(([label,href],i)=><Link key={href} href={href} aria-current={path===href?"page":undefined}><span aria-hidden="true">0{i+1}</span>{label}</Link>)}</nav></aside><div className="docs-main"><div className="docs-topline"><span>LAPENZER / TECHNICAL REFERENCE</span><Link href="/models/uzuske">UZUSKE 1.0 ↗</Link></div>{children}</div></div>;
}
