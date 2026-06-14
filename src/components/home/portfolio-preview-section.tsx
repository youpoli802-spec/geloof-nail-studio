"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Maximize2 } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { PORTFOLIO } from "@/lib/constants";
import { uk } from "@/lib/i18n";

export function PortfolioPreviewSection() {
  const [selected, setSelected] = useState<(typeof PORTFOLIO)[0] | null>(null);
  const preview = PORTFOLIO.slice(0, 6);

  return (
    <section className="section-padding bg-charcoal text-white">
      <div className="container-luxury">
        <FadeIn>
          <SectionHeader
            subtitle={uk.portfolio.subtitle}
            title={uk.portfolio.ourPortfolio}
            description={uk.portfolio.previewDesc}
            className="[&_h2]:text-white [&_p]:text-white/60"
          />
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {preview.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.1}>
              <button
                onClick={() => setSelected(item)}
                className={`group relative overflow-hidden rounded-xl ${
                  i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto md:min-h-[400px]" : "aspect-square"
                }`}
              >
                <Image
                  src={item.afterImage}
                  alt={item.titleUk}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-display text-lg">{item.titleUk}</p>
                </div>
                <div className="absolute top-3 right-3 p-2 rounded-full bg-white/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={16} className="text-white" />
                </div>
              </button>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="text-center mt-12">
          <Button variant="luxury" size="lg" asChild>
            <Link href="/portfolio">
              {uk.portfolio.exploreGallery}
              <ArrowRight className="ml-1" />
            </Link>
          </Button>
        </FadeIn>
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          {selected && (
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-square">
                <Image src={selected.afterImage} alt={selected.titleUk} fill className="object-cover" />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <h3 className="font-display text-2xl mb-2">{selected.titleUk}</h3>
                <p className="text-muted-foreground capitalize mb-4">{selected.style}</p>
                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span key={tag} className="text-xs px-3 py-1 rounded-full bg-beige text-charcoal">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
