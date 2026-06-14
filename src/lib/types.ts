export interface Service {
  id: string;
  name: string;
  nameUk: string;
  category: ServiceCategory;
  description: string;
  descriptionUk: string;
  duration: number;
  price: number;
  image: string;
  popular?: boolean;
}

export type ServiceCategory =
  | "manicure"
  | "pedicure"
  | "extensions"
  | "nail-art"
  | "repair"
  | "express";

export interface Master {
  id: string;
  name: string;
  title: string;
  titleUk: string;
  bio: string;
  bioUk: string;
  image: string;
  specialties: string[];
  rating: number;
}

export interface TeamMember extends Master {
  instagram?: string;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  text: string;
  textUk: string;
  date: string;
  source: "google" | "instagram" | "website";
  verified: boolean;
  photos?: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  titleUk: string;
  style: string;
  beforeImage: string;
  afterImage: string;
  tags: string[];
  videoUrl?: string;
}

export interface Appointment {
  id: string;
  userId: string;
  serviceId: string;
  masterId: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  price: number;
}

export interface BeautyPassport {
  userId: string;
  previousDesigns: string[];
  allergies: string[];
  favoriteColors: string[];
  preferredMasterId?: string;
  serviceHistory: { serviceId: string; date: string }[];
}

export interface MembershipPlan {
  id: string;
  name: string;
  nameUk: string;
  price: number;
  benefits: string[];
  benefitsUk: string[];
  popular?: boolean;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface BookingState {
  serviceId: string | null;
  masterId: string | null;
  date: Date | null;
  time: string | null;
}
