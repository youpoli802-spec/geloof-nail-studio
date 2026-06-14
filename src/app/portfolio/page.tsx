"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Search, Maximize2, X } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/shared/fade-in";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { PORTFOLIO, PORTFOLIO_STYLES } from "@/lib/constants";
import { uk } from "@/lib/i18n";

function BeforeAfterSlider({
  before,
  after,
  title,
}: {
  before: string;
  after: string;
  title: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl cursor-col-resize select-none">
      <Image src={after} alt={`${title} — після`} fill className="object-cover" sizes="50vw" />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image src={before} alt={`${title} — до`} fill className="object-cover" sizes="50vw" />
      </div>
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center">
          <div className="w-1 h-4 bg-gold rounded" />
        </div>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-20"
        aria-label={uk.portfolio.sliderLabel}
      />
      <span className="absolute bottom-3 left-3 text-xs text-white bg-charcoal/60 px-2 py-1 rounded">
        {uk.common.before}
      </span>
      <span className="absolute bottom-3 right-3 text-xs text-white bg-charcoal/60 px-2 py-1 rounded">
        {uk.common.after}
      </span>
    </div>
  );
}

export default function PortfolioPage() {
  const [style, setStyle] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<(typeof PORTFOLIO)[0] | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  const filtered = useMemo(() => {
    return PORTFOLIO.filter((item) => {
      const matchStyle = style === "all" || item.style === style;
      const matchSearch =
        !search ||
        item.titleUk.toLowerCase().includes(search.toLowerCase()) ||
        item.tags.some((t) => t.includes(search.toLowerCase()));
      return matchStyle && matchSearch;
    });
  }, [style, search]);

  return (
    <div className="pt-24">
      <section className="section-padding bg-beige min-h-screen">
        <div className="container-luxury">
          <FadeIn>
            <SectionHeader
              subtitle={uk.portfolio.subtitle}
              title={uk.portfolio.title}
              description={uk.portfolio.description}
            />
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <Input
                  placeholder={uk.portfolio.searchPlaceholder}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_STYLES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      style === s.id
                        ? "bg-gold text-white"
                        : "bg-white text-charcoal hover:bg-gold/10"
                    }`}
                  >
                    {s.labelUk}
                  </button>
                ))}
              </div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => (
              <FadeIn key={item.id} delay={i * 0.05}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
                  <BeforeAfterSlider
                    before={item.beforeImage}
                    after={item.afterImage}
                    title={item.titleUk}
                  />
                  <div className="p-5 flex items-center justify-between">
                    <div>
                      <h3 className="font-display text-lg text-charcoal">{item.titleUk}</h3>
                      <div className="flex gap-2 mt-2">
                        {item.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="text-xs text-muted-foreground">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setSelected(item);
                        setFullscreen(true);
                      }}
                      className="p-2 rounded-lg hover:bg-beige transition-colors"
                      aria-label={uk.portfolio.fullscreen}
                    >
                      <Maximize2 size={18} className="text-gold" />
                    </button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-12">{uk.portfolio.noResults}</p>
          )}
        </div>
      </section>

      <Dialog open={fullscreen} onOpenChange={setFullscreen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-charcoal border-none">
          {selected && (
            <div className="relative">
              <button
                onClick={() => setFullscreen(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/20 text-white hover:bg-white/30"
              >
                <X size={20} />
              </button>
              <BeforeAfterSlider
                before={selected.beforeImage}
                after={selected.afterImage}
                title={selected.titleUk}
              />
              <div className="p-6 text-white">
                <h3 className="font-display text-2xl">{selected.titleUk}</h3>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
