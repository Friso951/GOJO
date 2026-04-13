import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-headline text-3xl text-white mb-1">Gojo</h3>
            <p className="text-gold text-[10px] tracking-[4px] uppercase font-body mb-5">
              Ethiopian Restaurant
            </p>
            <p className="text-gray-400 text-sm font-body leading-relaxed">
              Authentic Ethiopian cuisine in the heart of Leeuwarden. Warmth,
              community, and flavour — the spirit of Gojo.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] tracking-[4px] uppercase text-gold font-body mb-5">
              Navigate
            </p>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/reservations", label: "Reservations" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-body text-gray-400 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] tracking-[4px] uppercase text-gold font-body mb-5">
              Visit Us
            </p>
            <address className="not-italic text-gray-400 text-sm font-body space-y-2">
              <p>Weerd 22</p>
              <p>8911 HM Leeuwarden</p>
              <p>Netherlands</p>
              <p className="pt-2">
                <a
                  href="tel:+31580000000"
                  className="hover:text-gold transition-colors duration-200"
                >
                  +31 58 000 0000
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@restaurantgojo.nl"
                  className="hover:text-gold transition-colors duration-200"
                >
                  info@restaurantgojo.nl
                </a>
              </p>
            </address>
            <div className="mt-5">
              <p className="text-[10px] tracking-[4px] uppercase text-gold font-body mb-2">
                Hours
              </p>
              <p className="text-gray-400 text-sm font-body">
                Tue – Sun: 17:00 – 22:00
              </p>
              <p className="text-gray-400 text-sm font-body">Monday: Closed</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs font-body">
            © {new Date().getFullYear()} Restaurant Gojo. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs font-body">
            Weerd 22, 8911 HM Leeuwarden
          </p>
        </div>
      </div>
    </footer>
  );
}
