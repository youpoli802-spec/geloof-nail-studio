"use client";

import Image from "next/image";
import { Star, BadgeCheck, ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/fade-in";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { REVIEWS } from "@/lib/constants";
import { uk } from "@/lib/i18n";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? "fill-gold text-gold" : "text-gray-200"}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: (typeof REVIEWS)[0] }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <StarRating rating={review.rating} />
        <Badge variant="outline" className="capitalize text-xs">
          {uk.reviews.sources[review.source]}
        </Badge>
      </div>
      <p className="text-charcoal/80 leading-relaxed mb-4">&ldquo;{review.textUk}&rdquo;</p>
      {review.photos && review.photos.length > 0 && (
        <div className="flex gap-2 mb-4">
          {review.photos.map((photo, i) => (
            <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden">
              <Image src={photo} alt="Фото відгуку" fill className="object-cover" />
            </div>
          ))}
        </div>
      )}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-white font-medium text-sm">
            {review.author.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-sm flex items-center gap-1">
              {review.author}
              {review.verified && <BadgeCheck size={14} className="text-gold" />}
            </p>
            <p className="text-xs text-muted-foreground">
              {new Date(review.date).toLocaleDateString("uk-UA", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
        {review.verified && (
          <Badge variant="verified" className="text-xs">
            {uk.common.verified}
          </Badge>
        )}
      </div>
    </div>
  );
}

export default function ReviewsPage() {
  const avgRating = REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length;

  const bySource = {
    all: REVIEWS,
    google: REVIEWS.filter((r) => r.source === "google"),
    instagram: REVIEWS.filter((r) => r.source === "instagram"),
    website: REVIEWS.filter((r) => r.source === "website"),
  };

  return (
    <div className="pt-24">
      <section className="section-padding bg-beige min-h-screen">
        <div className="container-luxury">
          <FadeIn>
            <SectionHeader
              subtitle={uk.reviews.subtitle}
              title={uk.reviews.clientReviews}
              description={uk.reviews.clientReviewsDesc}
            />
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12 p-8 bg-white rounded-2xl shadow-sm">
              <div className="text-center">
                <p className="font-display text-5xl text-charcoal">{avgRating.toFixed(1)}</p>
                <StarRating rating={Math.round(avgRating)} />
              </div>
              <div className="h-12 w-px bg-border hidden sm:block" />
              <div className="text-center">
                <p className="text-2xl font-medium text-charcoal">{REVIEWS.length}+</p>
                <p className="text-sm text-muted-foreground">{uk.reviews.happyClients}</p>
              </div>
              <div className="h-12 w-px bg-border hidden sm:block" />
              <a
                href="https://g.page/geloof-nails/review"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gold hover:text-gold-dark transition-colors text-sm font-medium"
              >
                {uk.reviews.leaveReview} <ExternalLink size={14} />
              </a>
            </div>
          </FadeIn>

          <Tabs defaultValue="all">
            <TabsList className="mb-8">
              <TabsTrigger value="all">{uk.common.all} ({bySource.all.length})</TabsTrigger>
              <TabsTrigger value="google">Google ({bySource.google.length})</TabsTrigger>
              <TabsTrigger value="instagram">Instagram ({bySource.instagram.length})</TabsTrigger>
              <TabsTrigger value="website">{uk.reviews.sources.website} ({bySource.website.length})</TabsTrigger>
            </TabsList>

            {(["all", "google", "instagram", "website"] as const).map((source) => (
              <TabsContent key={source} value={source}>
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {bySource[source].map((review) => (
                    <StaggerItem key={review.id}>
                      <ReviewCard review={review} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </div>
  );
}
