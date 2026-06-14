import Link from "next/link";
import { Instagram, Phone, Send, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";
import { uk } from "@/lib/i18n";

const FOOTER_LINKS = {
  studio: [
    { href: "/services", label: uk.nav.services },
    { href: "/portfolio", label: uk.nav.portfolio },
    { href: "/reviews", label: uk.nav.reviews },
    { href: "/contact", label: uk.nav.contact },
  ],
  features: [
    { href: "/booking", label: uk.footer.onlineBooking },
    { href: "/ai-design", label: uk.footer.aiNailDesign },
    { href: "/try-on", label: uk.footer.virtualTryOn },
    { href: "/membership", label: uk.nav.membership },
    { href: "/account", label: uk.footer.clientAccount },
  ],
};

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="section-padding container-luxury">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-display text-2xl font-light tracking-widest mb-4">
              GELOOF
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              {uk.footer.tagline}
            </p>
            <div className="flex gap-4">
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-white/20 hover:border-gold hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={SITE_CONFIG.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-white/20 hover:border-gold hover:text-gold transition-colors"
                aria-label="Telegram"
              >
                <Send size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-gold text-sm font-medium tracking-wider uppercase mb-4">
              {uk.footer.studio}
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.studio.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold text-sm font-medium tracking-wider uppercase mb-4">
              {uk.footer.features}
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.features.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold text-sm font-medium tracking-wider uppercase mb-4">
              {uk.footer.contact}
            </h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold shrink-0" />
                <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{uk.footer.hours}</p>
                <p>{uk.footer.weekdays}: {SITE_CONFIG.workingHours.weekdays}</p>
                <p>{uk.footer.saturday}: {SITE_CONFIG.workingHours.saturday}</p>
                <p>{uk.footer.sunday}: {SITE_CONFIG.workingHours.sunday}</p>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/40">
          <p>&copy; {new Date().getFullYear()} Geloof Nail Studio. {uk.footer.rights}</p>
          <p className="text-xs">{uk.footer.crafted}</p>
        </div>
      </div>
    </footer>
  );
}
