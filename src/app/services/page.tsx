"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SERVICES, SERVICE_CATEGORIES } from "@/lib/constants";
import { formatPrice, formatDuration } from "@/lib/utils";
import { uk } from "@/lib/i18n";
import type { ServiceCategory } from "@/lib/types";

export default function ServicesPage() {
  const [category, setCategory] = useState<ServiceCategory | "all">("all");

  const filtered =
    category === "all"
      ? SERVICES
      : SERVICES.filter((s) => s.category === category);

  return (
    <div className="pt-24">
      <section className="section-padding bg-beige">
        <div className="container-luxury">
          <FadeIn>
            <SectionHeader
              subtitle={uk.services.subtitle}
              title={uk.services.title}
              description={uk.services.description}
            />
          </FadeIn>

          <FadeIn delay={0.2}>
            <Tabs
              value={category}
              onValueChange={(v) => setCategory(v as ServiceCategory | "all")}
              className="mb-12"
            >
              <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
                <TabsTrigger value="all" className="data-[state=active]:bg-gold">
                  {uk.common.all}
                </TabsTrigger>
                {SERVICE_CATEGORIES.map((cat) => (
                  <TabsTrigger
                    key={cat.id}
                    value={cat.id}
                    className="data-[state=active]:bg-gold"
                  >
                    {cat.labelUk}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((service, i) => (
              <FadeIn key={service.id} delay={i * 0.05}>
                <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.nameUk}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    {service.popular && (
                      <Badge variant="popular" className="absolute top-4 left-4">
                        {uk.common.popular}
                      </Badge>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl text-charcoal mb-2">
                      {service.nameUk}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                      {service.descriptionUk}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {formatDuration(service.duration)}
                      </span>
                      <span className="text-gold font-semibold text-base">
                        {formatPrice(service.price)}
                      </span>
                    </div>
                    <Button variant="luxury" className="w-full" asChild>
                      <Link href={`/booking?service=${service.id}`}>
                        {uk.common.bookNow}
                        <ArrowRight size={16} />
                      </Link>
                    </Button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
