import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, Send, MapPin, Clock, MessageCircle } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SITE_CONFIG } from "@/lib/constants";
import { uk } from "@/lib/i18n";

export const metadata: Metadata = {
  title: uk.metadata.contactTitle,
  description: uk.metadata.contactDescription,
};

export default function ContactPage() {
  return (
    <div className="pt-24">
      <section className="section-padding bg-beige min-h-screen">
        <div className="container-luxury">
          <FadeIn>
            <SectionHeader
              subtitle={uk.contact.connect}
              title={uk.contact.contactUs}
              description={uk.contact.contactDesc}
            />
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <FadeIn direction="left">
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h3 className="font-display text-2xl mb-6">{uk.contact.sendMessage}</h3>
                <form className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">{uk.contact.name}</Label>
                      <Input id="name" placeholder={uk.contact.yourName} className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="phone">{uk.contact.phone}</Label>
                      <Input id="phone" type="tel" placeholder="+380..." className="mt-1.5" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">{uk.contact.email}</Label>
                    <Input id="email" type="email" placeholder="you@email.com" className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="message">{uk.contact.message}</Label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder={uk.contact.messagePlaceholder}
                      className="mt-1.5 flex w-full rounded-lg border border-input bg-white px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    />
                  </div>
                  <Button variant="luxury" className="w-full" type="submit">
                    {uk.contact.send}
                  </Button>
                </form>
              </div>
            </FadeIn>

            <FadeIn direction="right">
              <div className="space-y-4">
                {[
                  { icon: MapPin, title: uk.contact.address, content: SITE_CONFIG.address },
                  { icon: Phone, title: uk.contact.phone, content: SITE_CONFIG.phone, href: `tel:${SITE_CONFIG.phone}` },
                  { icon: Mail, title: uk.contact.email, content: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
                  { icon: Send, title: uk.contact.telegram, content: "@geloof_nails", href: SITE_CONFIG.telegram },
                  { icon: MessageCircle, title: uk.contact.instagram, content: "@geloof_nails", href: SITE_CONFIG.instagram },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                        {item.title}
                      </p>
                      {item.href ? (
                        <a href={item.href} className="text-charcoal hover:text-gold transition-colors">
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-charcoal">{item.content}</p>
                      )}
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                      {uk.contact.workingHours}
                    </p>
                    <div className="space-y-1 text-sm">
                      <p>{uk.footer.weekdays}: {SITE_CONFIG.workingHours.weekdays}</p>
                      <p>{uk.footer.saturday}: {SITE_CONFIG.workingHours.saturday}</p>
                      <p>{uk.footer.sunday}: {SITE_CONFIG.workingHours.sunday}</p>
                    </div>
                  </div>
                </div>

                <Button variant="luxury" size="lg" className="w-full" asChild>
                  <Link href="/booking">{uk.contact.bookOnline}</Link>
                </Button>
              </div>
            </FadeIn>
          </div>

          <FadeIn className="mt-12">
            <div className="rounded-2xl overflow-hidden shadow-lg h-[450px]">
              <iframe
                title={uk.contact.mapTitle}
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2719.8!2d${SITE_CONFIG.coordinates.lng}!3d${SITE_CONFIG.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDbCsDI4JzU3LjAiTiAzMMKwNDMnMjMuOSJF!5e0!3m2!1suk!2sua!4v1!5m2!1suk!2sua`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
