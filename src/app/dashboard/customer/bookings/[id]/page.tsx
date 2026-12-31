"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState, ErrorState, LoadingState, fmtDate, taka } from "@/components/dashboard/page-state";
import { ReviewForm } from "@/components/review-form";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { startPayment } from "../page";

const FLOW = ["Pending", "Confirmed", "Preparation", "In Progress", "Completed"];
function menuCategories(b: any) {
  const menu = b.menuSnapshot;
  if (Array.isArray(menu)) {
    if (menu[0]?.items) return menu;
    return [{ category: "Menu", items: menu }];
  }
  return menu?.categories || [];
}

export default function Page() {
  const [id, setId] = useState("");
  useEffect(() => { setId(window.location.pathname.split("/").filter(Boolean).pop() || ""); }, []);
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showReview, setShowReview] = useState(false);
  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true); setError("");
    try { const d = await apiJson(`/api/bookings/${id}`); setBooking(d.booking); }
    catch (e: any) { setError(e?.status === 404 ? "This booking does not exist or belongs to another user." : e?.data?.message || "Could not load booking"); }
    finally { setLoading(false); }
  }, [id]);
  useEffect(() => { load(); }, [load]);

  if (loading) return <DashboardShell defaultRole="customer"><LoadingState /></DashboardShell>;
  if (error || !booking) return <DashboardShell defaultRole="customer"><ErrorState message={error || "Booking not found"} retry={load} /><p className="mt-4 text-sm"><Link className="text-primary hover:underline" href="/dashboard/customer/bookings">Back to my bookings</Link></p></DashboardShell>;

  const terminal = ["Rejected", "Cancelled"].includes(booking.status);
  const reason = [...(booking.statusHistory || [])].reverse().find((h: any) => h.status === booking.status)?.reason;
  const pricePerPerson = booking.priceSnapshot?.pricePerPerson;
  const awaiting = booking.status === "Completed" && !["Paid", "Refunded"].includes(booking.paymentStatus);
  return (
    <DashboardShell defaultRole="customer">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionHeading align="left" title={`${booking.eventType} booking`} description="All prices and menu details below come from the snapshot saved when you booked." />
        <Button variant="outline" className="rounded-full" onClick={() => window.print()}>Print summary</Button>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-heading text-xl font-semibold">{booking.packageSnapshot?.name || "Package"}</h2><StatusBadge status={booking.status} /></div>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-muted-foreground">Event date</dt><dd className="font-medium">{fmtDate(booking.eventDate)}</dd></div>
              <div><dt className="text-muted-foreground">Location</dt><dd className="font-medium">{booking.location}</dd></div>
              <div><dt className="text-muted-foreground">Guests</dt><dd className="font-medium">{booking.guests}</dd></div>
              <div><dt className="text-muted-foreground">Special requests</dt><dd>{booking.specialRequests || "None"}</dd></div>
              <div><dt className="text-muted-foreground">Booking reference</dt><dd className="font-medium">#{String(booking._id || booking.id || "").slice(-6).toUpperCase()}</dd></div>
              <div><dt className="text-muted-foreground">Booked on</dt><dd className="font-medium">{fmtDate(booking.createdAt)}</dd></div>
            </dl>
          </section>

          <section className="rounded-xl border border-border bg-card p-5 shadow-sm" aria-label="Booking progress">
            <h2 className="font-heading text-xl font-semibold">Progress</h2>
            {terminal ? (
              <div className="mt-4 rounded-lg bg-destructive/5 p-4"><p className="font-medium">This booking was {booking.status.toLowerCase()}.</p>{reason && <p className="mt-1 text-sm text-muted-foreground">Reason: {reason}</p>}</div>
            ) : (
              <ol className="mt-5 space-y-0">{FLOW.map((s, i) => {
                const hist = (booking.statusHistory || []).find((h: any) => h.status === s);
                const done = !!hist, current = booking.status === s;
                return <li key={s} className="relative flex gap-4 pb-6 last:pb-0">{i < FLOW.length - 1 && <span className={`absolute left-[11px] top-6 h-[calc(100%-24px)] w-0.5 ${done ? "bg-primary" : "bg-border"}`} /> }<span className={`z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${done ? "border-primary bg-primary text-white" : "border-border bg-card text-muted-foreground"}`} aria-hidden>{done ? "✓" : i + 1}</span><span><span className={`font-medium ${current ? "text-primary" : ""}`}>{s}</span>{hist && <span className="block text-xs text-muted-foreground">{fmtDate(hist.changedAt)}{hist.reason ? ` · ${hist.reason}` : ""}</span>}</span></li>;
              })}</ol>
            )}
          </section>

          <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <h2 className="font-heading text-xl font-semibold">Menu snapshot</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">{menuCategories(booking).length ? menuCategories(booking).map((cat: any) => <div key={cat.category}><h3 className="text-sm font-semibold text-primary">{cat.category}</h3><ul className="mt-2 space-y-2 text-sm">{(cat.items || []).map((item: any, i: number) => <li key={i}><span className="font-medium">{item.name}</span>{item.description && <span className="block text-muted-foreground">{item.description}</span>}</li>)}</ul></div>) : <EmptyState title="No menu saved" />}</div>
          </section>
          {booking.status === "Completed" && !booking.reviewed && (showReview ? <ReviewForm bookingId={id} onClose={() => setShowReview(false)} onSubmit={async () => { setShowReview(false); await load(); }} /> : <Button variant="outline" className="rounded-full" onClick={() => setShowReview(true)}>Write a review</Button>)}
        </div>

        <aside className="space-y-6">
          <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <h2 className="font-heading text-xl font-semibold">Price summary</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Price per person</dt><dd className="font-medium">{taka(pricePerPerson)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Guests</dt><dd>× {booking.guests}</dd></div>
              <div className="flex justify-between border-t border-border pt-3 text-base"><dt className="font-semibold">Total</dt><dd className="font-bold">{taka(booking.totalAmount)}</dd></div>
            </dl>
          </section>
          <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <h2 className="font-heading text-xl font-semibold">Payment</h2>
            <p className="mt-3 flex items-center gap-2 text-sm"><span className="text-muted-foreground">Status</span><StatusBadge status={booking.paymentStatus} />{awaiting && <span className="font-medium text-primary">Awaiting Payment</span>}</p>
            <p className="mt-2 text-sm text-muted-foreground">Payment is available only for Completed bookings and is marked Paid only after SSLCommerz server verification.</p>
            {awaiting ? <Button className="mt-4 w-full rounded-full" onClick={async () => { const t = toast.loading("Starting secure payment…"); try { await startPayment(id); } catch (e: any) { toast.error(e?.data?.message || "Could not start payment"); } finally { toast.dismiss(t); } }}>Pay Now</Button> : booking.paymentStatus === "Paid" ? <p className="mt-3 text-sm font-medium text-olive">Paid — thank you.</p> : booking.paymentStatus === "Refunded" ? <p className="mt-3 text-sm text-muted-foreground">This payment was refunded.</p> : <p className="mt-3 text-sm text-muted-foreground">Pay Now will appear here after the event is Completed.</p>}
            <div className="mt-4 min-h-10 rounded-lg border border-dashed border-border p-3 text-center text-xs text-muted-foreground">Secure payment space</div>
          </section>
        </aside>
      </div>
    </DashboardShell>
  );
}
