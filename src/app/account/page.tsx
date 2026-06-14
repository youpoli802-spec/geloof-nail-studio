"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  History,
  Heart,
  Gift,
  Users,
  Crown,
  Mail,
  LogIn,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SERVICES } from "@/lib/constants";
import { formatPrice, LOYALTY_BENEFITS } from "@/lib/utils";
import { uk } from "@/lib/i18n";

const MOCK_USER = {
  name: "Юлія Коваленко",
  email: "yulia@email.com",
  loyaltyPoints: 1850,
  loyaltyLevel: "gold" as const,
  referralCode: "YUL8K2M",
};

const MOCK_APPOINTMENTS = [
  {
    id: "1",
    serviceId: "gel-manicure",
    master: "Анна Коваленко",
    date: "2025-06-20",
    time: "14:00",
    status: "confirmed" as const,
  },
  {
    id: "2",
    serviceId: "custom-nail-art",
    master: "Olena Petrenko",
    date: "2025-05-15",
    time: "11:00",
    status: "completed" as const,
  },
];

function LoginForm() {
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl p-8 shadow-sm">
      <h3 className="font-display text-2xl text-center mb-6">{uk.account.welcomeBack}</h3>
      <form className="space-y-4">
        <div>
          <Label htmlFor="login-email">{uk.contact.email}</Label>
          <Input id="login-email" type="email" placeholder="you@email.com" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="login-password">{uk.account.password}</Label>
          <Input id="login-password" type="password" className="mt-1.5" />
        </div>
        <Button variant="luxury" className="w-full" type="submit">
          <LogIn size={16} /> {uk.account.signInBtn}
        </Button>
      </form>
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-2 text-muted-foreground">{uk.account.orContinue}</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="w-full">Google</Button>
        <Button variant="outline" className="w-full">Apple</Button>
      </div>
      <p className="text-center text-sm text-muted-foreground mt-6">
        {uk.account.noAccount}{" "}
        <button className="text-gold hover:underline">{uk.account.register}</button>
      </p>
    </div>
  );
}

function Dashboard() {
  const loyalty = LOYALTY_BENEFITS[MOCK_USER.loyaltyLevel];
  const favoriteServices = SERVICES.filter((s) => s.popular).slice(0, 3);

  const getServiceName = (serviceId: string) =>
    SERVICES.find((s) => s.id === serviceId)?.nameUk ?? serviceId;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-white rounded-2xl shadow-sm">
        <div>
          <h3 className="font-display text-2xl">{MOCK_USER.name}</h3>
          <p className="text-muted-foreground text-sm">{MOCK_USER.email}</p>
        </div>
        <div className="flex items-center gap-3">
          <div
            className="px-4 py-2 rounded-xl text-sm font-medium"
            style={{ backgroundColor: `${loyalty.color}20`, color: loyalty.color }}
          >
            <Crown size={14} className="inline mr-1" />
            {loyalty.label} · {loyalty.discount}% {uk.account.off}
          </div>
          <Badge>{MOCK_USER.loyaltyPoints} {uk.account.pts}</Badge>
        </div>
      </div>

      <Tabs defaultValue="upcoming">
        <TabsList>
          <TabsTrigger value="upcoming">
            <Calendar size={14} className="mr-1" /> {uk.account.upcoming}
          </TabsTrigger>
          <TabsTrigger value="history">
            <History size={14} className="mr-1" /> {uk.account.history}
          </TabsTrigger>
          <TabsTrigger value="favorites">
            <Heart size={14} className="mr-1" /> {uk.account.favorites}
          </TabsTrigger>
          <TabsTrigger value="passport">
            <Gift size={14} className="mr-1" /> {uk.account.beautyPassport}
          </TabsTrigger>
          <TabsTrigger value="referral">
            <Users size={14} className="mr-1" /> {uk.account.referral}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="mt-6">
          <div className="space-y-4">
            {MOCK_APPOINTMENTS.filter((a) => a.status === "confirmed").map((apt) => (
              <Card key={apt.id}>
                <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-medium">{getServiceName(apt.serviceId)}</h4>
                    <p className="text-sm text-muted-foreground">
                      {uk.booking.with} {apt.master} · {apt.date} {uk.booking.at} {apt.time}
                    </p>
                  </div>
                  <Badge variant="verified">{uk.common.confirmed}</Badge>
                </CardContent>
              </Card>
            ))}
            <Button variant="luxury" asChild>
              <Link href="/booking">{uk.account.bookNew}</Link>
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <div className="space-y-4">
            {MOCK_APPOINTMENTS.filter((a) => a.status === "completed").map((apt) => (
              <Card key={apt.id}>
                <CardContent className="p-5">
                  <h4 className="font-medium">{getServiceName(apt.serviceId)}</h4>
                  <p className="text-sm text-muted-foreground">
                    {apt.master} · {apt.date}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="favorites" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {favoriteServices.map((s) => (
              <Card key={s.id}>
                <CardContent className="p-5">
                  <h4 className="font-medium">{s.nameUk}</h4>
                  <p className="text-gold text-sm mt-1">{formatPrice(s.price)}</p>
                  <Button variant="ghost" size="sm" className="mt-2 px-0" asChild>
                    <Link href={`/booking?service=${s.id}`}>{uk.account.bookAgain}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="passport" className="mt-6">
          <Card>
            <CardContent className="p-6 space-y-6">
              <h4 className="font-display text-xl">{uk.account.yourPassport}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    {uk.account.favoriteColors}
                  </p>
                  <div className="flex gap-2">
                    {["#C9A86A", "#E8B4B8", "#F7F3EE", "#111111"].map((c) => (
                      <div
                        key={c}
                        className="w-8 h-8 rounded-full border-2 border-white shadow"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    {uk.account.preferredMaster}
                  </p>
                  <p className="font-medium">Anna Kovalenko</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    {uk.account.allergies}
                  </p>
                  <p className="text-sm">{uk.account.noneRecorded}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    {uk.account.previousDesigns}
                  </p>
                  <p className="text-sm">Rose Gold French, Nude Gel, Crystal Art</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="referral" className="mt-6">
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="mx-auto text-gold mb-4" size={32} />
              <h4 className="font-display text-xl mb-2">{uk.account.inviteFriends}</h4>
              <p className="text-muted-foreground text-sm mb-6">{uk.account.inviteDesc}</p>
              <div className="inline-block px-6 py-3 bg-beige rounded-xl font-mono text-lg tracking-widest mb-4">
                {MOCK_USER.referralCode}
              </div>
              <div className="flex justify-center gap-3">
                <Button variant="outline" size="sm">
                  <Mail size={14} className="mr-1" /> {uk.account.shareEmail}
                </Button>
                <Button variant="luxury" size="sm">{uk.account.copyCode}</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function AccountPage() {
  const [isLoggedIn] = useState(true);

  return (
    <div className="pt-24">
      <section className="section-padding bg-beige min-h-screen">
        <div className="container-luxury max-w-4xl">
          <FadeIn>
            <SectionHeader
              subtitle={uk.account.subtitle}
              title={isLoggedIn ? uk.account.myAccount : uk.account.signIn}
              description={isLoggedIn ? uk.account.loggedInDesc : uk.account.loggedOutDesc}
            />
          </FadeIn>
          {isLoggedIn ? <Dashboard /> : <LoginForm />}
        </div>
      </section>
    </div>
  );
}
