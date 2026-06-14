import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Premium manicure, pedicure, nail extensions, nail art, and express services at Geloof Nail Studio in Odesa.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
