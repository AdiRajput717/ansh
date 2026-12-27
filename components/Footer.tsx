import Image from "next/image";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Products", href: "#products" },
  { label: "Catalogue", href: "#catalogue" },
  { label: "Process", href: "#process" },
  { label: "Quality", href: "#quality" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export function Footer() {
  return (
    <footer className="bg-charcoal text-neutral-300">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-20 overflow-hidden border border-white/15 bg-charcoal-elevated shrink-0">
                <Image
                  src="/images/logo.jpg"
                  alt="ANSH-P Industries logo"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="font-display text-base font-semibold tracking-wider text-white">
                  ANSH-P INDUSTRIES
                </div>
                <div className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-copper-light">
                  Your Design. Our Precision.
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
              CNC EPE foam cutting, custom protective inserts, wooden boxes,
              and hard plastic carry case solutions tailored to your design
              requirements.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
              Navigation
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-neutral-300 transition-colors hover:text-copper-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
              Direct Contact
            </div>
            <div className="mt-4 space-y-2.5 text-sm">
              <div>
                <a
                  href="mailto:anshpindustries@gmail.com"
                  className="text-white hover:text-copper-light transition-colors break-all"
                >
                  anshpindustries@gmail.com
                </a>
              </div>
              <div className="font-mono text-xs text-neutral-400">
                Phone: +91 __________________
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <div>© ANSH-P INDUSTRIES. All rights reserved.</div>
          <div className="font-mono uppercase tracking-[0.16em] text-neutral-500">
            CNC Foam &amp; Protective Packaging
          </div>
        </div>
      </div>
    </footer>
  );
}
