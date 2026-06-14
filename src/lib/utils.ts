import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number, currency = "UAH"): string {
  return new Intl.NumberFormat("uk-UA", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} хв`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours} год ${mins} хв` : `${hours} год`;
}

export function generateReferralCode(name: string): string {
  const prefix = name.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, "G");
  const suffix = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${prefix}${suffix}`;
}

export function getLoyaltyLevel(points: number): LoyaltyLevel {
  if (points >= 5000) return "diamond";
  if (points >= 3000) return "platinum";
  if (points >= 1500) return "gold";
  return "silver";
}

export type LoyaltyLevel = "silver" | "gold" | "platinum" | "diamond";

export const LOYALTY_BENEFITS: Record<
  LoyaltyLevel,
  { discount: number; label: string; color: string }
> = {
  silver: { discount: 5, label: "Silver", color: "#C0C0C0" },
  gold: { discount: 10, label: "Gold", color: "#C9A86A" },
  platinum: { discount: 15, label: "Platinum", color: "#E5E4E2" },
  diamond: { discount: 20, label: "Diamond", color: "#B9F2FF" },
};
