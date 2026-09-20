import Link from "next/link";

const footerLinks = [
  { href: "/herbarium", label: "Herbarium" },
  { href: "/identify", label: "Identify" },
  { href: "/explore", label: "Explore" },
  { href: "/ask", label: "Ask Maomao" },
  { href: "/about", label: "About & Sources" },
];

export default function Footer() {
  return (
    <footer className="border-t border-muted-gold/20 bg-parchment/60 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl font-light tracking-widest text-ink mb-3">
              MAOMAO
            </p>
            <p className="font-sans text-sm text-ink/60 leading-relaxed max-w-xs">
              An interactive botanical apothecary. Plant knowledge grounded in
              real science — never invented.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <p className="font-sans text-xs tracking-widest uppercase text-muted-gold mb-4">
              Explore
            </p>
            <ul className="flex flex-col gap-2" role="list">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-sm text-ink/60 hover:text-ink transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Disclaimer */}
          <div>
            <p className="font-sans text-xs tracking-widest uppercase text-muted-gold mb-4">
              Important
            </p>
            <p className="font-sans text-xs text-ink/50 leading-relaxed">
              All content is for educational purposes only and does not
              constitute medical advice. Always consult a qualified healthcare
              professional before using any plant-based remedy.
            </p>
            <p className="font-sans text-xs text-ink/40 mt-4">
              Sources: NIH/NCCIH, PubMed, Kew POWO, USDA.
            </p>
          </div>
        </div>

        <hr className="ink-rule my-8" />

        <p className="font-sans text-xs text-ink/40 text-center">
          © {new Date().getFullYear()} MAOMAO Botanical Apothecary. Educational
          use only.
        </p>
      </div>
    </footer>
  );
}
