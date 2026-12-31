"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "./dashboard-shell";
import { ScrollableTable } from "./scrollable-table";
import { StatusBadge } from "./status-badge";
import { EmptyState, ErrorState, LoadingState, fmtDate, taka } from "./page-state";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";

export function PaymentsView({ role }: { role: "customer" | "manager" }) {
  const [items, setItems] = useState<any[]>([]);
  const [pendingBookings, setPendingBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      if (role === "customer") {
        const [tx, bk] = await Promise.all([apiJson(`/api/payments/mine${filter ? `?status=${filter}` : ""}`), apiJson("/api/bookings?limit=100")]);
        setItems(tx.transactions || []);
        setPendingBookings((bk.bookings || []).filter((b: any) => b.status === "Completed" && !["Paid", "Refunded"].includes(b.paymentStatus)));
      } else {
        const [tx, bk] = await Promise.all([apiJson(`/api/transactions/manager${filter ? `?status=${filter}` : ""}`), apiJson("/api/bookings?limit=100")]);
        setItems(tx.transactions || []);
        setPendingBookings((bk.bookings || []).filter((b: any) => b.status === "Completed" && !["Paid", "Refunded"].includes(b.paymentStatus)));
      }
    } catch (e: any) { setError(e?.data?.message || "Could not load payments"); }
    finally { setLoading(false); }
  }, [role, filter]);
  useEffect(() => { load(); }, [load]);

  const received = items.filter(t => t.status === "Paid").reduce((s, t) => s + Number(t.amount || 0), 0);
  const pending = items.filter(t => t.status === "Pending").length;
  return (
    <DashboardShell defaultRole={role}>
      <SectionHeading title="Payments" description={role === "manager" ? "Received, pending and awaiting-payment transactions for your bookings." : "Your payment history and bookings still awaiting payment."} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Received (Paid)</p><p className="mt-1 font-heading text-2xl font-semibold">{taka(received)}</p></div>
        <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Pending transactions</p><p className="mt-1 font-heading text-2xl font-semibold">{pending}</p></div>
        <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Awaiting Payment bookings</p><p className="mt-1 font-heading text-2xl font-semibold">{pendingBookings.length}</p></div>
      </div>
      <label className="mb-3 block max-w-xs text-sm font-medium">Filter by status<select value={filter} onChange={e => setFilter(e.target.value)} className="mt-1 w-full rounded-full border border-border bg-card px-4 py-2"><option value="">All statuses</option>{["Pending", "Paid", "Failed", "Refunded"].map(s => <option key={s}>{s}</option>)}</select></label>
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : items.length === 0 && pendingBookings.length === 0 ? <EmptyState title="No payments yet" text={role === "customer" ? "Completed bookings will show a Pay Now button." : "Paid transactions for your bookings will appear here."} /> : (
        <div className="space-y-6">
          {pendingBookings.length > 0 && <section><h2 className="mb-3 font-heading text-lg font-semibold">Awaiting Payment</h2><div className="grid gap-3 sm:grid-cols-2">{pendingBookings.map((b: any) => <div key={String(b._id || b.id)} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4"><span className="text-sm"><strong>{b.eventType}</strong><span className="block text-muted-foreground">{fmtDate(b.eventDate)} · {taka(b.totalAmount)}</span></span><StatusBadge status="Pending" /></div>)}</div></section>}
          {items.length > 0 && <ScrollableTable><table className="w-full min-w-[760px] text-sm"><thead><tr className="border-b border-border text-left text-xs uppercase text-muted-foreground"><th className="px-4 py-3">Transaction</th><th className="px-4 py-3">Booking</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Method</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Status</th></tr></thead><tbody>{items.map(t => <tr key={String(t._id || t.transactionId)} className="border-b border-border/60"><td className="px-4 py-3 font-medium">{t.transactionId}</td><td className="px-4 py-3">{t.bookingId ? <Link className="text-primary hover:underline" href={`${role === "manager" ? "/dashboard/manager/bookings" : "/dashboard/customer/bookings"}/${String(t.bookingId)}`}>View booking</Link> : "—"}</td><td className="px-4 py-3">{taka(t.amount)} {t.currency || "BDT"}</td><td className="px-4 py-3">{t.paymentMethod || "SSLCommerz"}</td><td className="px-4 py-3">{fmtDate(t.paidAt || t.createdAt)}</td><td className="px-4 py-3"><StatusBadge status={t.status} /></td></tr>)}</tbody></table></ScrollableTable>}
        </div>
      )}
      <Button variant="outline" className="mt-4 rounded-full" asChild><Link href={role === "manager" ? "/dashboard/manager/bookings" : "/dashboard/customer/bookings"}>Back to bookings</Link></Button>
    </DashboardShell>
  );
}
