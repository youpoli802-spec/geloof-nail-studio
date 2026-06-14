import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SERVICES } from "@/lib/constants";
import { formatPrice, formatDuration } from "@/lib/utils";
import { uk } from "@/lib/i18n";

const popularServices = SERVICES.filter((s) => s.popular).slice(0, 4);

export function PopularServicesSection() {
  return (
    <section className="section-padding luxury-gradient">
      <div className="container-luxury">
        <FadeIn>
          <SectionHeader
            subtitle={uk.popularServices.subtitle}
            title={uk.popularServices.title}
            description={uk.popularServices.description}
          />
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularServices.map((service) => (
            <StaggerItem key={service.id}>
              <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.nameUk}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <Badge variant="popular" className="absolute top-4 left-4">
                    {uk.common.popular}
                  </Badge>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg text-charcoal mb-2">{service.nameUk}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                    {service.descriptionUk}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gold font-semibold">{formatPrice(service.price)}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <Clock size={12} />
                        {formatDuration(service.duration)}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/booking?service=${service.id}`}>
                        {uk.popularServices.book} <ArrowRight size={14} />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="/services">
              {uk.common.viewAllServices}
              <ArrowRight className="ml-1" />
            </Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
