"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CalendarDays, CheckCircle2, Clock, CreditCard, Package, Users, Wallet } from "lucide-react";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "./dashboard-shell";
import { StatCard } from "./stat-card";
import { StatusBadge } from "./status-badge";
import { EmptyState, ErrorState, LoadingState, fmtDate, taka } from "./page-state";
import { SectionHeading } from "@/components/layout/section-heading";

const PIE_COLORS = ["#C2410C", "#3F6212", "#1C1917", "#E8A15C", "#7A9B3F", "#B91C1C", "#78716C"];

export function Overview({ role, title, description }: { role: "customer" | "manager" | "admin"; title: string; description: string }) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const r = await apiJson(`/api/analytics/${role}`); setData(r.stats); }
    catch (e: any) { setError(e?.data?.message || e?.message || "Could not load dashboard"); }
    finally { setLoading(false); }
  }, [role]);
  useEffect(() => { load(); }, [load]);

  const stats = data || {};
  const bookingsPath = role === "admin" ? "/dashboard/admin/bookings" : role === "manager" ? "/dashboard/manager/bookings" : "/dashboard/customer/bookings";
  const cards = role === "admin" ? [
    { title: "Revenue (Paid)", value: taka(stats.totalRevenue), icon: <Wallet className="h-5 w-5" /> },
    { title: "Bookings", value: stats.totalBookings ?? 0, icon: <CalendarDays className="h-5 w-5" /> },
    { title: "Awaiting Payment", value: stats.awaitingPayment ?? 0, icon: <Clock className="h-5 w-5" /> },
    { title: "Users", value: stats.totalUsers ?? 0, icon: <Users className="h-5 w-5" /> },
    { title: "Packages", value: stats.totalPackages ?? 0, icon: <Package className="h-5 w-5" /> },
  ] : role === "manager" ? [
    { title: "My Bookings", value: stats.totalBookings ?? 0, icon: <CalendarDays className="h-5 w-5" /> },
    { title: "Revenue (Paid)", value: taka(stats.totalRevenue), icon: <Wallet className="h-5 w-5" /> },
    { title: "Awaiting Payment", value: stats.awaitingPayment ?? 0, icon: <Clock className="h-5 w-5" /> },
    { title: "My Packages", value: stats.totalPackages ?? 0, icon: <Package className="h-5 w-5" /> },
  ] : [
    { title: "My Bookings", value: stats.totalBookings ?? 0, icon: <CalendarDays className="h-5 w-5" /> },
    { title: "Awaiting Payment", value: stats.awaitingPayment ?? 0, icon: <Clock className="h-5 w-5" /> },
    { title: "Completed", value: stats.statusCounts?.Completed ?? 0, icon: <CheckCircle2 className="h-5 w-5" /> },
    { title: "Total Paid", value: taka(stats.totalSpent), icon: <CreditCard className="h-5 w-5" /> },
  ];

  return (
    <DashboardShell defaultRole={role}>
      <SectionHeading title={title} description={description} />
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(c => <StatCard key={c.title} {...c} />)}</div>

          <div className="grid gap-6 xl:grid-cols-2">
            <section className="rounded-xl border border-border bg-card p-5 shadow-sm" aria-label="Monthly revenue chart">
              <h2 className="font-heading text-lg font-semibold">Monthly revenue</h2>
              {(stats.monthlyRevenue || []).length ? (
                <div className="mt-4 h-64 w-full min-w-0"><ResponsiveContainer width="100%" height="100%"><BarChart data={stats.monthlyRevenue}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" tick={{ fontSize: 12 }} /><YAxis tickFormatter={(v: number) => `৳${v}`} tick={{ fontSize: 12 }} /><Tooltip formatter={(v: any) => taka(v)} /><Bar dataKey="revenue" fill="#C2410C" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div>
              ) : <EmptyState title="No revenue yet" text="Paid transactions will appear here." />}
            </section>
            <section className="rounded-xl border border-border bg-card p-5 shadow-sm" aria-label="Booking status chart">
              <h2 className="font-heading text-lg font-semibold">Booking status</h2>
              {(stats.statusDistribution || []).filter((s: any) => s.count > 0).length ? (
                <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
                  <div className="h-56 w-full max-w-56 shrink-0"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={stats.statusDistribution} dataKey="count" nameKey="status" innerRadius="55%" outerRadius="85%">{(stats.statusDistribution || []).map((_: any, i: number) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
                  <ul className="w-full space-y-2 text-sm">{(stats.statusDistribution || []).map((s: any) => <li key={s.status} className="flex items-center justify-between gap-3"><span className="flex items-center gap-2"><StatusBadge status={s.status} /> </span><strong>{s.count}</strong></li>)}</ul>
                </div>
              ) : <EmptyState title="No bookings yet" text="Status counts will appear here." />}
            </section>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <h2 className="font-heading text-lg font-semibold">Popular packages</h2>
              <div className="mt-4 space-y-3">{(stats.popularPackages || []).length ? stats.popularPackages.map((p: any) => <div key={p.id || p.name} className="flex items-center justify-between gap-3 rounded-lg bg-muted/50 px-4 py-3 text-sm"><span className="font-medium">{p.name}</span><span className="text-muted-foreground">{p.bookings} booking{p.bookings === 1 ? "" : "s"}</span></div>) : <EmptyState title="No packages booked yet" />}</div>
            </section>
            <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3"><h2 className="font-heading text-lg font-semibold">Recent bookings</h2><Link className="text-sm font-medium text-primary hover:underline" href={bookingsPath}>View all</Link></div>
              <div className="mt-4 space-y-3">{(stats.recentBookings || []).length ? stats.recentBookings.map((b: any) => {
                const id = String(b._id || b.id || "").replace(/^#/, "");
                const href = role === "customer" ? `${bookingsPath}/${id}` : bookingsPath;
                return <Link key={b._id || id} href={href} className="flex items-center justify-between gap-3 rounded-lg bg-muted/50 px-4 py-3 text-sm hover:bg-muted"><span className="min-w-0"><span className="block truncate font-medium">{b.eventType} · {fmtDate(b.eventDate)}</span><span className="text-muted-foreground">{b.guests} guests · {taka(b.totalAmount)}</span></span><StatusBadge status={b.status} /></Link>;
              }) : <EmptyState title="No bookings yet" />}</div>
            </section>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
