import Link from "next/link";
import { Phone, Mail, Send, MapPin, Clock } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";
import { uk } from "@/lib/i18n";

export function ContactSection() {
  return (
    <section className="section-padding bg-beige">
      <div className="container-luxury">
        <FadeIn>
          <SectionHeader
            subtitle={uk.contact.subtitle}
            title={uk.contact.title}
            description={uk.contact.description}
          />
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <FadeIn direction="left">
            <div className="space-y-6">
              {[
                { icon: MapPin, label: uk.contact.address, value: SITE_CONFIG.address },
                { icon: Phone, label: uk.contact.phone, value: SITE_CONFIG.phone, href: `tel:${SITE_CONFIG.phone}` },
                { icon: Mail, label: uk.contact.email, value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
                { icon: Send, label: uk.contact.telegram, value: "@geloof_nails", href: SITE_CONFIG.telegram },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-5 rounded-xl bg-white shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <item.icon size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a href={item.href} className="text-charcoal hover:text-gold transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-charcoal">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-4 p-5 rounded-xl bg-white shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    {uk.contact.workingHours}
                  </p>
                  <div className="space-y-1 text-sm text-charcoal">
                    <p>{uk.footer.weekdays}: {SITE_CONFIG.workingHours.weekdays}</p>
                    <p>{uk.footer.saturday}: {SITE_CONFIG.workingHours.saturday}</p>
                    <p>{uk.footer.sunday}: {SITE_CONFIG.workingHours.sunday}</p>
                  </div>
                </div>
              </div>

              <Button variant="luxury" size="lg" className="w-full sm:w-auto" asChild>
                <Link href="/booking">{uk.contact.bookVisit}</Link>
              </Button>
            </div>
          </FadeIn>

          <FadeIn direction="right">
            <div className="rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-full min-h-[400px]">
              <iframe
                title={uk.contact.mapTitle}
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2719.8!2d${SITE_CONFIG.coordinates.lng}!3d${SITE_CONFIG.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDbCsDI4JzU3LjAiTiAzMMKwNDMnMjMuOSJF!5e0!3m2!1suk!2sua!4v1!5m2!1suk!2sua`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
