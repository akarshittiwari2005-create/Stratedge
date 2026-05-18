import Link from "next/link";

const FOOTER_LINKS = {
  Services: [
    { label: "Sales Intelligence", href: "/services#sales-intelligence" },
    { label: "Inventory Analytics", href: "/services#inventory-analytics" },
    { label: "Credit Tracking", href: "/services#credit-tracking" },
    { label: "Demand Forecasting", href: "/services#demand-forecasting" },
    { label: "Executive Dashboards", href: "/services#executive-dashboards" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Blog / Insights", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  Industries: [
    { label: "FMCG Distribution", href: "/services" },
    { label: "Wholesale Trade", href: "/services" },
    { label: "Retail Chains", href: "/services" },
    { label: "Logistics & Supply Chain", href: "/services" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-2">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue to-purple flex items-center justify-center text-white text-xs font-bold">
                SE
              </div>
              <span className="font-semibold text-[1.05rem] tracking-tight">StratEdge</span>
            </Link>
            <p className="text-sm text-text-3 leading-relaxed mb-4">
              Intelligence Behind Distribution. Business analytics consulting for FMCG distributors and SME trading businesses.
            </p>
            <p className="text-xs text-text-3">Kanpur, Uttar Pradesh, India</p>
            <a
              href="mailto:hello@stratedge.in"
              className="text-xs text-text-3 hover:text-text transition-colors mt-1 block"
            >
              hello@stratedge.in
            </a>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold mb-4 text-text">{category}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-3 hover:text-text transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-3">
            © {new Date().getFullYear()} StratEdge. All rights reserved.
          </p>
          <p className="text-xs text-text-3">
            Turning Distribution Data into Decisions.
          </p>
        </div>
      </div>
    </footer>
  );
}
