import { NextResponse } from "next/server";

const MOCK_DESIGNS = [
  {
    id: "1",
    name: "Rose Gold Elegance",
    colors: ["#C9A86A", "#E8B4B8", "#F7F3EE"],
    image: "https://images.unsplash.com/photo-1604654896290-9fbd1c2b3c8b?w=400&q=80",
    trend: "Spring 2025",
  },
  {
    id: "2",
    name: "Midnight Chrome",
    colors: ["#111111", "#C0C0C0", "#2C2C2C"],
    image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400&q=80",
    trend: "Trending",
  },
  {
    id: "3",
    name: "Blush Minimal",
    colors: ["#F5D0C5", "#FFFFFF", "#E8B4B8"],
    image: "https://images.unsplash.com/photo-1610992081292-7a4a3dc1bfb9?w=400&q=80",
    trend: "Minimal Luxury",
  },
];

export async function POST() {
  // Production: integrate with OpenAI Vision / Replicate for real AI generation
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return NextResponse.json({
    designs: MOCK_DESIGNS,
    message: "AI designs generated successfully",
  });
}
