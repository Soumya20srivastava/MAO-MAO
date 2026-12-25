"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Flower2, FlaskConical, Leaf, Search, Settings, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

const nav = [
  { href: "/", label: "Cabinet", icon: Flower2 }, { href: "/herbarium", label: "Herbarium", icon: Leaf },
  { href: "/identify", label: "Identify", icon: Search }, { href: "/ask", label: "Ask Maomao", icon: Sparkles },
  { href: "/explore", label: "Explore", icon: FlaskConical }, { href: "/journal", label: "Journal", icon: BookOpen },
];
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return <div className="site-frame"><aside className="side-rail">
    <Link className="brand-seal" href="/" aria-label="Maomao Herbarium home"><span>✿</span></Link><div className="rail-caption">MAOMAO</div>
    <nav className="rail-nav" aria-label="Main navigation">{nav.map(({ href, label, icon: Icon }) => {
      const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
      return <Link key={href} href={href} className={"rail-link " + (active ? "active" : "")} title={label} aria-label={label}><Icon size={20}/><span>{label}</span></Link>;
    })}</nav>
    <div className="rail-bottom"><Link href="/about" className={"rail-link " + (pathname === "/about" ? "active" : "")} title="About and sources" aria-label="About and sources"><Settings size={19}/><span>Sources &amp; about</span></Link><span className="rail-version">FIELD NOTES · V1</span></div>
  </aside><div className="site-content">
    <header className="topbar"><div><span className="crumb">MAOMAO’S CABINET</span><span className="crumb-divider">/</span><span className="crumb">{nav.find(item => item.href === pathname)?.label ?? (pathname.startsWith("/herbarium/") ? "Plant profile" : "Field guide")}</span></div><Link className="topbar-badge" href="/about"><span className="status-dot"/> Source-first botanical guide</Link></header>
    <main>{children}</main><footer className="site-footer"><span>MAOMAO · BOTANICAL KNOWLEDGE, CAREFULLY SOURCED</span><span><Link href="/about#sources">Sources</Link><i>·</i> Educational only, not medical advice</span></footer>
  </div></div>;
}
