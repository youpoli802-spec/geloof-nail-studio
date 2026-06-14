import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addAppointment } from "@/lib/admin-store";
import { SERVICES } from "@/lib/constants";

const bookingSchema = z.object({
  serviceId: z.string(),
  masterId: z.string(),
  date: z.string(),
  time: z.string(),
  userId: z.string().optional(),
  clientName: z.string().optional(),
  clientPhone: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = bookingSchema.parse(body);

    const service = SERVICES.find((s) => s.id === data.serviceId);
    const price = service?.price ?? 0;

    const appointment = addAppointment({
      userId: data.userId ?? "guest",
      serviceId: data.serviceId,
      masterId: data.masterId,
      date: data.date,
      time: data.time,
      status: "pending",
      price,
      clientName: data.clientName,
      clientPhone: data.clientPhone,
    });

    await scheduleReminders(appointment);

    return NextResponse.json({ success: true, appointment });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Невірні дані запису" }, { status: 400 });
    }
    return NextResponse.json({ error: "Помилка бронювання" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const masterId = searchParams.get("masterId");
  const date = searchParams.get("date");

  if (!masterId || !date) {
    return NextResponse.json({ error: "masterId and date required" }, { status: 400 });
  }

  // In production: query Supabase for booked slots
  const bookedSlots = ["11:00", "14:30", "16:00"];

  return NextResponse.json({ bookedSlots });
}

async function scheduleReminders(appointment: { id: string }) {
  // Production: use cron job or queue (Vercel Cron, Inngest, etc.)
  // 24h before: Telegram + Email + SMS via /api/reminders
  // 2h before: Telegram only
  console.log("Reminders scheduled for appointment:", appointment.id);
}
