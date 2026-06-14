import { NextRequest, NextResponse } from "next/server";
import {
  getAppointments,
  updateAppointmentStatus,
  deleteAppointment,
} from "@/lib/admin-store";
import { SERVICES, MASTERS } from "@/lib/constants";
import { ADMIN_COOKIE, SESSION_VALUE } from "@/lib/admin-auth";

function isAuthenticated(request: NextRequest): boolean {
  return request.cookies.get(ADMIN_COOKIE)?.value === SESSION_VALUE;
}

export async function GET(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const appointments = getAppointments().map((apt) => ({
    ...apt,
    serviceName: SERVICES.find((s) => s.id === apt.serviceId)?.nameUk ?? apt.serviceId,
    masterName: MASTERS.find((m) => m.id === apt.masterId)?.name ?? apt.masterId,
  }));

  return NextResponse.json({ appointments });
}

export async function PATCH(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, status } = await request.json();
    const updated = updateAppointmentStatus(id, status);
    if (!updated) {
      return NextResponse.json({ error: "Запис не знайдено" }, { status: 404 });
    }
    return NextResponse.json({ appointment: updated });
  } catch {
    return NextResponse.json({ error: "Помилка оновлення" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  const deleted = deleteAppointment(id);
  if (!deleted) {
    return NextResponse.json({ error: "Запис не знайдено" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
