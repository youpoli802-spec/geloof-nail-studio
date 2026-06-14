import type { Appointment } from "@/lib/types";

export interface StoredAppointment extends Appointment {
  clientName?: string;
  clientPhone?: string;
  createdAt: string;
}

const appointments: StoredAppointment[] = [
  {
    id: "demo-1",
    userId: "guest",
    serviceId: "gel-manicure",
    masterId: "anna",
    date: "2025-06-20",
    time: "14:00",
    status: "confirmed",
    price: 650,
    clientName: "Юлія Коваленко",
    clientPhone: "+380 67 123 4567",
    createdAt: new Date().toISOString(),
  },
  {
    id: "demo-2",
    userId: "guest",
    serviceId: "custom-nail-art",
    masterId: "olena",
    date: "2025-06-18",
    time: "11:00",
    status: "pending",
    price: 800,
    clientName: "Катерина Шевченко",
    clientPhone: "+380 50 987 6543",
    createdAt: new Date().toISOString(),
  },
];

export function getAppointments(): StoredAppointment[] {
  return [...appointments].sort(
    (a, b) => new Date(`${b.date}T${b.time}`).getTime() - new Date(`${a.date}T${a.time}`).getTime()
  );
}

export function addAppointment(data: Omit<StoredAppointment, "id" | "createdAt">): StoredAppointment {
  const appointment: StoredAppointment = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  appointments.unshift(appointment);
  return appointment;
}

export function updateAppointmentStatus(
  id: string,
  status: StoredAppointment["status"]
): StoredAppointment | null {
  const index = appointments.findIndex((a) => a.id === id);
  if (index === -1) return null;
  appointments[index] = { ...appointments[index], status };
  return appointments[index];
}

export function deleteAppointment(id: string): boolean {
  const index = appointments.findIndex((a) => a.id === id);
  if (index === -1) return false;
  appointments.splice(index, 1);
  return true;
}
