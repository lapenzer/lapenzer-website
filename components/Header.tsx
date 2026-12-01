"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
const links = [["Solutions", "/solutions"], ["Technology", "/technology"], ["Research", "/research"], ["Laboratory", "/laboratory"], ["Company", "/company"]];
const technologyLinks = [
  ["Route prediction", "/technology/route-prediction", "Rank candidate paths through networks."],
  ["Network influence", "/technology/network-influence", "Explore aggregate influence models."],
  ["Conflict simulation", "/technology/conflict-simulation", "Inspect conditional scenarios."],
  ["Agent fabric", "/technology/agent-fabric", "Explore agent interoperability research."],
  ["Models & downloads", "/models", "Access local evaluation software."],
  ["Developer resources", "/developers", "Read documentation and examples."]
];
export function Header() {
  const [open,setOpen]=useState(false),[expanded,setExpanded]=useState(false),[pointerMotion,setPointerMotion]=useState(false);
  const path=usePathname(),menu=useRef<HTMLElement>(null),toggle=useRef<HTMLButtonElement>(null),disclosure=useRef<HTMLDivElement>(null),disclosureToggle=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(!open)return;
    const before=document.body.style.overflow;document.body.style.overflow="hidden";
    const desktop=window.matchMedia("(min-width: 901px)");
    const closeOnDesktop=()=>{if(desktop.matches)setOpen(false);};
    desktop.addEventListener("change",closeOnDesktop);
    const key=(e:KeyboardEvent)=>{
      if(e.key==="Escape"){setOpen(false);toggle.current?.focus();}
      if(e.key==="Tab"){
        const elements=[toggle.current!,...Array.from(menu.current?.querySelectorAll<HTMLElement>("a")??[])],index=elements.indexOf(document.activeElement as HTMLElement);
        if(e.shiftKey&&index<=0){e.preventDefault();elements[elements.length-1]?.focus();}
        if(!e.shiftKey&&(index===elements.length-1||index<0)){e.preventDefault();elements[0]?.focus();}
      }
    };
    window.addEventListener("keydown",key);
    return()=>{document.body.style.overflow=before;window.removeEventListener("keydown",key);desktop.removeEventListener("change",closeOnDesktop);};
  },[open]);
  useEffect(()=>{
    if(!expanded)return;
    const outside=(e:PointerEvent)=>{if(!disclosure.current?.contains(e.target as Node))setExpanded(false);};
    const escape=(e:KeyboardEvent)=>{if(e.key==="Escape"){setExpanded(false);disclosureToggle.current?.focus();}};
    const mobile=window.matchMedia("(max-width: 900px)");
    const closeOnMobile=()=>{if(mobile.matches)setExpanded(false);};
    document.addEventListener("pointerdown",outside);document.addEventListener("keydown",escape);mobile.addEventListener("change",closeOnMobile);
    return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape);mobile.removeEventListener("change",closeOnMobile);};
  },[expanded]);
  const close=()=>{setOpen(false);setExpanded(false);};
  return <header className="site-nav light"><div className="shell nav-inner">
    <Link href="/" className="wordmark" aria-label="LAPENZER home" onClick={close}><Image src="/lapenzer-logo.svg" alt="" width={32} height={28} unoptimized/><span>LAPENZER</span></Link>
    <nav className="nav-links" aria-label="Primary">{links.map(([name,href])=>href==="/technology"?
      <div className="nav-disclosure" key={href} ref={disclosure} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setExpanded(false);}}>
        <Link href={href} aria-current={path===href||path.startsWith(href+"/")?"page":undefined} onClick={close}>{name}</Link>
        <button ref={disclosureToggle} className="nav-disclosure-toggle" type="button" aria-label="Technology navigation" aria-controls="technology-navigation" aria-expanded={expanded} onClick={e=>{setPointerMotion(e.detail>0);setExpanded(v=>!v);}}><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></button>
        <div id="technology-navigation" className="nav-disclosure-panel" hidden={!expanded} data-motion={pointerMotion?"pointer":"keyboard"}><p className="nav-panel-label">Technology & research</p>{technologyLinks.map(([title,to,desc])=><Link key={to} href={to} onClick={close}><span><strong>{title}</strong><small>{desc}</small></span><span aria-hidden="true">↗</span></Link>)}</div>
      </div>:<Link key={href} href={href} onClick={close} aria-current={path===href||path.startsWith(href+"/")?"page":undefined}>{name}</Link>)}</nav>
    <Link className="nav-cta" href="/contact" onClick={close}>Discuss a project <span aria-hidden="true">↗</span></Link>
    <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls="mobile-navigation" onClick={e=>{setPointerMotion(e.detail>0);setExpanded(false);setOpen(v=>!v);}}>{open?"Close −":"Menu ＋"}</button>
  </div><nav ref={menu} id="mobile-navigation" className="mobile-navigation" aria-label="Mobile primary" hidden={!open} data-motion={pointerMotion?"pointer":"keyboard"}>{links.map(([name,href],i)=><Link key={href} href={href} onClick={close}><small>0{i+1}</small>{name}<span aria-hidden="true">↗</span></Link>)}<Link href="/contact" onClick={close}>Discuss your challenge ↗</Link><Link href="/developers/docs" onClick={close}>Developer documentation ↗</Link></nav></header>;
}
