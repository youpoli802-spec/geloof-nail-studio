import Image from "next/image";
import Link from "next/link";
import { Instagram, Star } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/fade-in";
import { TEAM, INSTAGRAM_POSTS, SITE_CONFIG } from "@/lib/constants";
import { uk } from "@/lib/i18n";

export function TeamSection() {
  return (
    <section className="section-padding luxury-gradient">
      <div className="container-luxury">
        <FadeIn>
          <SectionHeader
            subtitle={uk.team.subtitle}
            title={uk.team.title}
            description={uk.team.description}
          />
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM.map((member) => (
            <StaggerItem key={member.id}>
              <div className="group text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-gold/20 group-hover:ring-gold/50 transition-all duration-500">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="192px"
                  />
                </div>
                <h3 className="font-display text-xl text-charcoal mb-1">{member.name}</h3>
                <p className="text-gold text-sm mb-3">{member.titleUk}</p>
                <div className="flex items-center justify-center gap-1 mb-3">
                  <Star size={14} className="fill-gold text-gold" />
                  <span className="text-sm text-muted-foreground">{member.rating}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto mb-4">
                  {member.bioUk}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.specialties.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-3 py-1 rounded-full bg-white text-charcoal/70"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function InstagramSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        <FadeIn>
          <SectionHeader
            subtitle={uk.instagram.subtitle}
            title={uk.instagram.title}
            description={uk.instagram.description}
          />
        </FadeIn>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
          {INSTAGRAM_POSTS.map((src: string, i: number) => (
            <FadeIn key={i} delay={i * 0.05}>
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-lg"
              >
                <Image
                  src={src}
                  alt={`${uk.instagram.postAlt} ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 33vw, 16vw"
                />
                <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="text-white" size={24} />
                </div>
              </a>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="text-center mt-8">
          <Link
            href={SITE_CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-dark transition-colors text-sm font-medium"
          >
            <Instagram size={18} />
            {uk.instagram.follow}
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
