"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  Calendar,
  Clock,
  User,
  Scissors,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { format, addDays, startOfDay, isSunday } from "date-fns";
import { uk as dateFnsUk } from "date-fns/locale";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SERVICES, MASTERS, WORKING_SLOTS } from "@/lib/constants";
import { formatPrice, formatDuration, cn } from "@/lib/utils";
import { uk } from "@/lib/i18n";
import type { BookingState } from "@/lib/types";

const STEPS = [
  { id: 1, label: uk.booking.steps.service, icon: Scissors },
  { id: 2, label: uk.booking.steps.master, icon: User },
  { id: 3, label: uk.booking.steps.date, icon: Calendar },
  { id: 4, label: uk.booking.steps.time, icon: Clock },
];

function BookingContent() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");

  const [step, setStep] = useState(preselectedService ? 2 : 1);
  const [booking, setBooking] = useState<BookingState>({
    serviceId: preselectedService,
    masterId: null,
    date: null,
    time: null,
  });
  const [bookedSlots] = useState<string[]>(["11:00", "14:30", "16:00"]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const selectedService = SERVICES.find((s) => s.id === booking.serviceId);
  const selectedMaster = MASTERS.find((m) => m.id === booking.masterId);

  const availableDates = useMemo(() => {
    const dates: Date[] = [];
    const today = startOfDay(new Date());
    for (let i = 1; i <= 30; i++) {
      const date = addDays(today, i);
      if (!isSunday(date)) dates.push(date);
    }
    return dates;
  }, []);

  const availableSlots = useMemo(() => {
    if (!booking.date || !booking.masterId) return [];
    return WORKING_SLOTS.map((time) => ({
      time,
      available: !bookedSlots.includes(time),
    }));
  }, [booking.date, booking.masterId, bookedSlots]);

  const canProceed = () => {
    switch (step) {
      case 1: return !!booking.serviceId;
      case 2: return !!booking.masterId;
      case 3: return !!booking.date;
      case 4: return !!booking.time;
      default: return false;
    }
  };

  const handleConfirm = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: booking.serviceId,
          masterId: booking.masterId,
          date: booking.date ? format(booking.date, "yyyy-MM-dd") : null,
          time: booking.time,
        }),
      });
      if (res.ok) setIsConfirmed(true);
    } catch {
      setIsConfirmed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isConfirmed) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center mx-auto mb-6">
          <Check className="text-white" size={32} />
        </div>
        <h2 className="font-display text-3xl text-charcoal mb-4">{uk.booking.confirmed}</h2>
        <p className="text-muted-foreground mb-2">
          {selectedService?.nameUk} {uk.booking.with} {selectedMaster?.name}
        </p>
        <p className="text-muted-foreground mb-8">
          {booking.date &&
            format(booking.date, "EEEE, d MMMM yyyy", { locale: dateFnsUk })}{" "}
          {uk.booking.at} {booking.time}
        </p>
        <p className="text-sm text-muted-foreground">{uk.booking.confirmationNote}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <div className="flex items-center justify-between mb-8 overflow-x-auto">
          {STEPS.map((s) => {
            const Icon = s.icon;
            const isActive = step === s.id;
            const isComplete = step > s.id;
            return (
              <button
                key={s.id}
                onClick={() => s.id < step && setStep(s.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg transition-all shrink-0",
                  isActive && "bg-gold text-white",
                  isComplete && "text-gold",
                  !isActive && !isComplete && "text-muted-foreground"
                )}
              >
                <Icon size={16} />
                <span className="text-sm font-medium hidden sm:inline">{s.label}</span>
              </button>
            );
          })}
        </div>

        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                onClick={() => setBooking((b) => ({ ...b, serviceId: service.id }))}
                className={cn(
                  "text-left p-4 rounded-xl border-2 transition-all hover:shadow-md",
                  booking.serviceId === service.id
                    ? "border-gold bg-gold/5"
                    : "border-transparent bg-white"
                )}
              >
                <h4 className="font-medium text-charcoal">{service.nameUk}</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {formatDuration(service.duration)} · {formatPrice(service.price)}
                </p>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MASTERS.map((master) => (
              <button
                key={master.id}
                onClick={() => setBooking((b) => ({ ...b, masterId: master.id }))}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl border-2 transition-all hover:shadow-md text-left",
                  booking.masterId === master.id
                    ? "border-gold bg-gold/5"
                    : "border-transparent bg-white"
                )}
              >
                <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0">
                  <Image src={master.image} alt={master.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-medium text-charcoal">{master.name}</h4>
                  <p className="text-sm text-gold">{master.titleUk}</p>
                  <p className="text-xs text-muted-foreground mt-1">★ {master.rating}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {step === 3 && (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {availableDates.map((date) => (
              <button
                key={date.toISOString()}
                onClick={() => setBooking((b) => ({ ...b, date, time: null }))}
                className={cn(
                  "p-3 rounded-xl text-center transition-all hover:shadow-md",
                  booking.date?.toDateString() === date.toDateString()
                    ? "bg-gold text-white"
                    : "bg-white text-charcoal"
                )}
              >
                <p className="text-xs opacity-70">
                  {format(date, "EEE", { locale: dateFnsUk })}
                </p>
                <p className="text-lg font-medium">{format(date, "d")}</p>
                <p className="text-xs opacity-70">
                  {format(date, "MMM", { locale: dateFnsUk })}
                </p>
              </button>
            ))}
          </div>
        )}

        {step === 4 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {availableSlots.map(({ time, available }) => (
              <button
                key={time}
                disabled={!available}
                onClick={() => setBooking((b) => ({ ...b, time }))}
                className={cn(
                  "p-3 rounded-xl text-center text-sm font-medium transition-all",
                  !available && "opacity-30 cursor-not-allowed bg-gray-100",
                  available && booking.time === time && "bg-gold text-white",
                  available && booking.time !== time && "bg-white hover:shadow-md"
                )}
              >
                {time}
              </button>
            ))}
          </div>
        )}

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            disabled={step === 1}
          >
            <ChevronLeft size={16} /> {uk.common.back}
          </Button>
          {step < 4 ? (
            <Button
              variant="luxury"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canProceed()}
            >
              {uk.common.continue} <ChevronRight size={16} />
            </Button>
          ) : (
            <Button
              variant="luxury"
              onClick={handleConfirm}
              disabled={!canProceed() || isSubmitting}
            >
              {isSubmitting ? uk.booking.confirming : uk.booking.confirmBooking}
            </Button>
          )}
        </div>
      </div>

      <div>
        <Card className="sticky top-24">
          <CardContent className="p-6">
            <h3 className="font-display text-lg mb-4">{uk.booking.summary}</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{uk.booking.service}</span>
                <span className="font-medium">{selectedService?.nameUk || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{uk.booking.master}</span>
                <span className="font-medium">{selectedMaster?.name || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{uk.booking.date}</span>
                <span className="font-medium">
                  {booking.date
                    ? format(booking.date, "d MMM yyyy", { locale: dateFnsUk })
                    : "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{uk.booking.time}</span>
                <span className="font-medium">{booking.time || "—"}</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="font-medium">{uk.common.total}</span>
                <span className="text-gold font-semibold text-lg">
                  {selectedService ? formatPrice(selectedService.price) : "—"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <div className="pt-24">
      <section className="section-padding bg-beige min-h-screen">
        <div className="container-luxury max-w-5xl">
          <FadeIn>
            <SectionHeader
              subtitle={uk.booking.subtitle}
              title={uk.booking.title}
              description={uk.booking.description}
            />
          </FadeIn>
          <Suspense fallback={<div className="text-center py-12">{uk.common.loading}</div>}>
            <BookingContent />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
