import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  subtitle,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 sm:mb-16",
        align === "center" && "text-center mx-auto max-w-2xl",
        className
      )}
    >
      {subtitle && (
        <p className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-3">
          {subtitle}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-charcoal tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
      <div
        className={cn(
          "mt-6 h-px w-16 bg-gold",
          align === "center" && "mx-auto"
        )}
      />
    </div>
  );
}
