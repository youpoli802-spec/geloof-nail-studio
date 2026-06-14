import { Sparkles, Shield, Award, Heart } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/fade-in";
import { WHY_CHOOSE } from "@/lib/constants";
import { uk } from "@/lib/i18n";

const ICONS = { sparkles: Sparkles, shield: Shield, award: Award, heart: Heart };

export function WhyChooseSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        <FadeIn>
          <SectionHeader
            subtitle={uk.whyChoose.subtitle}
            title={uk.whyChoose.title}
            description={uk.whyChoose.description}
          />
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {WHY_CHOOSE.map((item) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            return (
              <StaggerItem key={item.titleUk}>
                <div className="group p-8 rounded-2xl bg-beige/50 hover:bg-beige transition-all duration-500 hover:shadow-lg">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-white" size={22} />
                  </div>
                  <h3 className="font-display text-xl text-charcoal mb-3">{item.titleUk}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.descriptionUk}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
