import { Star, BadgeCheck } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/fade-in";
import { Badge } from "@/components/ui/badge";
import { REVIEWS } from "@/lib/constants";
import { uk } from "@/lib/i18n";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "fill-gold text-gold" : "text-gray-200"}
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const featured = REVIEWS.slice(0, 3);

  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        <FadeIn>
          <SectionHeader
            subtitle={uk.reviews.subtitle}
            title={uk.reviews.title}
            description={uk.reviews.description}
          />
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((review) => (
            <StaggerItem key={review.id}>
              <div className="p-8 rounded-2xl bg-beige/30 hover:bg-beige/50 transition-colors duration-300 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <StarRating rating={review.rating} />
                  <Badge variant="outline" className="text-xs capitalize">
                    {uk.reviews.sources[review.source]}
                  </Badge>
                </div>
                <p className="text-charcoal/80 text-sm leading-relaxed flex-1 mb-6">
                  &ldquo;{review.textUk}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-white font-medium text-sm">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-sm text-charcoal flex items-center gap-1">
                      {review.author}
                      {review.verified && (
                        <BadgeCheck size={14} className="text-gold" />
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(review.date).toLocaleDateString("uk-UA", {
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
