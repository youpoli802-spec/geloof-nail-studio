"use client";

import { useState, useEffect, useCallback } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  DollarSign,
  Users,
  Calendar,
  TrendingUp,
  Scissors,
  UserCheck,
  CalendarDays,
  BarChart3,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/shared/fade-in";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatPrice } from "@/lib/utils";
import { uk } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface AppointmentRow {
  id: string;
  serviceName: string;
  masterName: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  price: number;
  clientName?: string;
  clientPhone?: string;
}

const REVENUE_DATA = [
  { month: uk.admin.months.jan, revenue: 85000 },
  { month: uk.admin.months.feb, revenue: 92000 },
  { month: uk.admin.months.mar, revenue: 78000 },
  { month: uk.admin.months.apr, revenue: 105000 },
  { month: uk.admin.months.may, revenue: 118000 },
  { month: uk.admin.months.jun, revenue: 95000 },
];

const OCCUPANCY_DATA = [
  { day: uk.admin.days.mon, rate: 72 },
  { day: uk.admin.days.tue, rate: 85 },
  { day: uk.admin.days.wed, rate: 78 },
  { day: uk.admin.days.thu, rate: 90 },
  { day: uk.admin.days.fri, rate: 95 },
  { day: uk.admin.days.sat, rate: 98 },
  { day: uk.admin.days.sun, rate: 65 },
];

const TOP_SERVICES = [
  { name: uk.admin.gelManicure, value: 35, color: "#C9A86A" },
  { name: uk.admin.nailArt, value: 25, color: "#D4BC8A" },
  { name: uk.admin.extensions, value: 20, color: "#A88B4A" },
  { name: uk.admin.pedicure, value: 12, color: "#E8D5B5" },
  { name: uk.admin.other, value: 8, color: "#F7F3EE" },
];

const STATUS_LABELS: Record<AppointmentRow["status"], string> = {
  pending: uk.common.pending,
  confirmed: uk.common.confirmed,
  completed: uk.common.completed,
  cancelled: uk.common.cancelled,
};

function AnalyticsDashboard() {
  const KPIS = [
    { label: uk.admin.monthlyRevenue, value: formatPrice(118000), icon: DollarSign, change: "+12%" },
    { label: uk.admin.occupancyRate, value: "87%", icon: Calendar, change: "+5%" },
    { label: uk.admin.returningClients, value: "68%", icon: UserCheck, change: "+3%" },
    { label: uk.admin.newClients, value: "42", icon: Users, change: "+8" },
    { label: uk.admin.topService, value: uk.admin.gelManicure, icon: Scissors, change: "35%" },
    { label: uk.admin.forecast, value: formatPrice(125000), icon: TrendingUp, change: "+6%" },
  ];

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {KPIS.map((kpi) => (
          <FadeIn key={kpi.label}>
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <kpi.icon size={18} className="text-gold" />
                  <span className="text-xs text-emerald-600 font-medium">{kpi.change}</span>
                </div>
                <p className="text-2xl font-display text-charcoal">{kpi.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{kpi.label}</p>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <FadeIn>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{uk.admin.revenueTrend}</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={REVENUE_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F7F3EE" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value: number) => [formatPrice(value), uk.admin.revenue]}
                    contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                  />
                  <Bar dataKey="revenue" fill="#C9A86A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{uk.admin.weeklyOccupancy}</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={OCCUPANCY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F7F3EE" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip formatter={(value: number) => [`${value}%`, uk.admin.occupancy]} />
                  <Line type="monotone" dataKey="rate" stroke="#C9A86A" strokeWidth={2} dot={{ fill: "#C9A86A" }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <FadeIn>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{uk.admin.topServices}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={TOP_SERVICES}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, value }) => `${name} ${value}%`}
                  >
                    {TOP_SERVICES.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-3">
                {TOP_SERVICES.map((s) => (
                  <div key={s.name} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="text-sm">{s.name}</span>
                    <span className="text-sm text-muted-foreground ml-auto">{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </FadeIn>
    </>
  );
}

function AppointmentsPanel() {
  const [appointments, setAppointments] = useState<AppointmentRow[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/appointments");
      if (res.ok) {
        const data = await res.json();
        setAppointments(data.appointments);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const updateStatus = async (id: string, status: AppointmentRow["status"]) => {
    const res = await fetch("/api/admin/appointments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) fetchAppointments();
  };

  if (loading) {
    return <p className="text-center text-muted-foreground py-12">{uk.common.loading}</p>;
  }

  if (appointments.length === 0) {
    return <p className="text-center text-muted-foreground py-12">{uk.admin.noAppointments}</p>;
  }

  return (
    <div className="space-y-4">
      {appointments.map((apt) => (
        <Card key={apt.id}>
          <CardContent className="p-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-medium text-charcoal">{apt.serviceName}</h4>
                  <Badge
                    variant="outline"
                    className={cn(
                      apt.status === "confirmed" && "border-emerald-500 text-emerald-600",
                      apt.status === "pending" && "border-amber-500 text-amber-600",
                      apt.status === "cancelled" && "border-red-400 text-red-500"
                    )}
                  >
                    {STATUS_LABELS[apt.status]}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {apt.masterName} · {apt.date} о {apt.time}
                </p>
                {apt.clientName && (
                  <p className="text-sm text-charcoal/70">
                    {uk.admin.client}: {apt.clientName}
                    {apt.clientPhone && ` · ${apt.clientPhone}`}
                  </p>
                )}
                <p className="text-sm text-gold font-medium">{formatPrice(apt.price)}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {apt.status === "pending" && (
                  <Button size="sm" variant="luxury" onClick={() => updateStatus(apt.id, "confirmed")}>
                    {uk.admin.confirm}
                  </Button>
                )}
                {apt.status === "confirmed" && (
                  <Button size="sm" variant="outline" onClick={() => updateStatus(apt.id, "completed")}>
                    {uk.admin.complete}
                  </Button>
                )}
                {apt.status !== "cancelled" && apt.status !== "completed" && (
                  <Button size="sm" variant="ghost" onClick={() => updateStatus(apt.id, "cancelled")}>
                    {uk.admin.cancel}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function AdminPage() {
  return (
    <div>
      <FadeIn>
        <SectionHeader
          subtitle={uk.admin.analytics}
          title={uk.admin.dashboard}
          description={uk.admin.dashboardDesc}
        />
      </FadeIn>

      <Tabs defaultValue="analytics" className="mt-8">
        <TabsList className="mb-6">
          <TabsTrigger value="analytics">
            <BarChart3 size={14} className="mr-1" />
            {uk.admin.analytics}
          </TabsTrigger>
          <TabsTrigger value="appointments">
            <CalendarDays size={14} className="mr-1" />
            {uk.admin.appointments}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analytics">
          <AnalyticsDashboard />
        </TabsContent>

        <TabsContent value="appointments">
          <AppointmentsPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}
