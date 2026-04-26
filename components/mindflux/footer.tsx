import Link from "next/link"

const footerLinks = {
  product: [
    { label: "How it works", href: "/product" },
    { label: "Features", href: "/product#features" },
    { label: "Pricing", href: "/contact" },
  ],
  company: [
    { label: "About", href: "/" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "PDPA Compliance", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-background rounded-lg flex items-center justify-center">
                <span className="text-foreground font-bold text-sm">H</span>
              </div>
              <span className="font-semibold">HireAI</span>
            </div>
            <p className="text-sm text-background/60 leading-relaxed mb-4">
              Hiring intelligence for Malaysian SMEs. Forward your inbox, get a shortlist.
            </p>
            <p className="text-xs text-background/40">
              A Mindflux Technology product
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-wider text-background/50 mb-4">
              Product
            </h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-wider text-background/50 mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-wider text-background/50 mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/50">
            2026 Mindflux Technology. All rights reserved.
          </p>
          <p className="text-sm text-background/50">
            Kuala Lumpur, Malaysia
          </p>
        </div>
      </div>
    </footer>
  )
}
