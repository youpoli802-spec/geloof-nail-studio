import Link from "next/link";
import { Check, Gift, Crown } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MEMBERSHIP_PLANS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { uk } from "@/lib/i18n";

export default function MembershipPage() {
  return (
    <div className="pt-24">
      <section className="section-padding bg-beige min-h-screen">
        <div className="container-luxury">
          <FadeIn>
            <SectionHeader
              subtitle={uk.membership.subtitle}
              title={uk.membership.title}
              description={uk.membership.description}
            />
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {MEMBERSHIP_PLANS.map((plan) => (
              <StaggerItem key={plan.id}>
                <div
                  className={`relative bg-white rounded-2xl p-8 h-full flex flex-col ${
                    plan.popular
                      ? "ring-2 ring-gold shadow-xl scale-[1.02]"
                      : "shadow-sm hover:shadow-lg"
                  } transition-all duration-300`}
                >
                  {plan.popular && (
                    <Badge variant="popular" className="absolute -top-3 left-1/2 -translate-x-1/2">
                      {uk.membership.mostPopular}
                    </Badge>
                  )}
                  <div className="text-center mb-6">
                    <Crown className="mx-auto text-gold mb-3" size={28} />
                    <h3 className="font-display text-2xl text-charcoal">{plan.nameUk}</h3>
                    <p className="text-3xl font-light text-gold mt-3">
                      {formatPrice(plan.price)}
                      <span className="text-sm text-muted-foreground">{uk.common.perMonth}</span>
                    </p>
                  </div>
                  <ul className="space-y-3 flex-1 mb-8">
                    {plan.benefitsUk.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-sm">
                        <Check size={16} className="text-gold shrink-0 mt-0.5" />
                        <span className="text-charcoal/80">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.popular ? "luxury" : "outline"}
                    className="w-full"
                    asChild
                  >
                    <Link href="/booking">{uk.membership.subscribe}</Link>
                  </Button>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn className="mt-16 max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <Gift className="mx-auto text-gold mb-4" size={32} />
              <h3 className="font-display text-2xl mb-3">{uk.membership.giftCertificates}</h3>
              <p className="text-muted-foreground mb-6">{uk.membership.giftDesc}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button variant="luxury">{uk.membership.purchaseGift}</Button>
                <Button variant="outline">{uk.membership.checkBalance}</Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
