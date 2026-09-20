"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/herbarium", label: "Herbarium" },
  { href: "/identify", label: "Identify" },
  { href: "/explore", label: "Explore" },
  { href: "/ask", label: "Ask Maomao" },
  { href: "/journal", label: "Journal" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-parchment/95 backdrop-blur-sm border-b border-muted-gold/20 shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav
        className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Wordmark */}
        <Link
          href="/"
          className="font-serif text-2xl font-light tracking-widest text-ink hover:text-jade transition-colors duration-300"
          aria-label="MAOMAO — home"
        >
          MAOMAO
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "font-sans text-sm tracking-wider uppercase transition-colors duration-200 relative group",
                  pathname === href
                    ? "text-jade"
                    : "text-ink/70 hover:text-ink"
                )}
              >
                {label}
                {/* underline accent */}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px bg-muted-gold transition-all duration-300",
                    pathname === href ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-ink/70 hover:text-ink transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
        aria-hidden={!mobileOpen}
      >
        <ul
          className="flex flex-col bg-parchment/98 backdrop-blur border-b border-muted-gold/20 px-6 pb-6 pt-2 gap-4"
          role="list"
        >
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "block font-sans text-sm tracking-wider uppercase py-2 transition-colors",
                  pathname === href ? "text-jade" : "text-ink/70 hover:text-ink"
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
