import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Appointment",
  description: "Book your nail appointment online at Geloof Nail Studio. Choose service, master, date, and time.",
};

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
