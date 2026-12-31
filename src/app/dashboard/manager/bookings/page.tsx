"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { ScrollableTable } from "@/components/dashboard/scrollable-table";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState, ErrorState, LoadingState, fmtDate, taka } from "@/components/dashboard/page-state";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const NEXT: Record<string, string> = { Pending: "Confirmed", Confirmed: "Preparation", Preparation: "In Progress", "In Progress": "Completed" };

export default function Page() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pending, setPending] = useState<{ type: "accept" | "reject" | "move"; b: any } | null>(null);
  const [reason, setReason] = useState("");
  const [rejectTarget, setRejectTarget] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const d = await apiJson("/api/bookings?limit=100"); setBookings(d.bookings || []); }
    catch (e: any) { setError(e?.data?.message || "Could not load bookings"); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function act() {
    if (!pending) return; setBusy(true);
    try {
      const body = pending.type === "reject" ? { reason: reason || undefined } : {};
      await apiJson(`/api/bookings/${pending.b._id || pending.b.id}/${pending.type}`, { method: "POST", body: JSON.stringify(body) });
      toast.success("Booking updated");
      setPending(null); setReason(""); await load();
    } catch (e: any) { toast.error(e?.data?.message || "Could not update booking"); }
    finally { setBusy(false); }
  }

  return (
    <DashboardShell defaultRole="manager">
      <SectionHeading title="Booking requests" description="Accept or reject Pending requests, then move each event one step at a time. Prices cannot be changed here." />
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : bookings.length === 0 ? <EmptyState title="No bookings for your packages yet" /> : (
        <ScrollableTable>
          <table className="w-full min-w-[980px] text-sm">
            <thead><tr className="border-b border-border text-left text-xs uppercase text-muted-foreground"><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Event</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Location</th><th className="px-4 py-3">Guests</th><th className="px-4 py-3">Package</th><th className="px-4 py-3">Total</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Actions</th></tr></thead>
            <tbody>{bookings.map((b: any) => {
              const id = String(b._id || b.id); const expanded = openId === id;
              return <Fragment key={id}>
                <tr className="border-b border-border/60 align-top hover:bg-muted/40">
                  <td className="px-4 py-3 font-medium">{b.customerName || b.customerEmail || "Customer"}</td><td className="px-4 py-3">{b.eventType}</td><td className="px-4 py-3">{fmtDate(b.eventDate)}</td><td className="px-4 py-3">{b.location}</td><td className="px-4 py-3">{b.guests}</td><td className="px-4 py-3">{b.packageSnapshot?.name || "Package"}</td><td className="px-4 py-3 font-medium">{taka(b.totalAmount)}</td>
                  <td className="px-4 py-3"><StatusBadge status={b.status} /><span className="mt-1 block text-xs text-muted-foreground">Payment: {b.paymentStatus}</span></td>
                  <td className="px-4 py-3"><div className="flex flex-wrap gap-1">
                    {b.status === "Pending" && <><Button size="sm" className="rounded-full" onClick={() => setPending({ type: "accept", b })}>Accept</Button><Button size="sm" variant="outline" className="rounded-full text-destructive" onClick={() => { setRejectTarget(b); setReason(""); }}>Reject</Button></>}
                    {NEXT[b.status] && b.status !== "Pending" && <Button size="sm" className="rounded-full" onClick={() => setPending({ type: "move", b })}>Move to {NEXT[b.status]}</Button>}
                    <Button size="sm" variant="ghost" className="rounded-full" onClick={() => setOpenId(expanded ? null : id)}>{expanded ? "Hide details" : "Details"}</Button>
                  </div></td>
                </tr>
                {expanded && <tr key={`${id}-detail`} className="border-b border-border/60 bg-muted/30"><td colSpan={9} className="px-4 py-4"><div className="grid gap-4 md:grid-cols-3 text-sm"><div><p className="font-semibold">Event details</p><p>{b.eventType} · {fmtDate(b.eventDate)} · {b.location}</p><p className="text-muted-foreground">{b.specialRequests || "No special requests"}</p></div><div><p className="font-semibold">Price snapshot</p><p>{taka(b.priceSnapshot?.pricePerPerson)} × {b.guests} guests = {taka(b.totalAmount)}</p></div><div><p className="font-semibold">Timeline</p><ol className="mt-1 space-y-1">{(b.statusHistory || []).map((h: any, i: number) => <li key={i}><StatusBadge status={h.status} /> <span className="text-muted-foreground">{fmtDate(h.changedAt)} {h.reason ? `· ${h.reason}` : ""}</span></li>)}</ol></div></div></td></tr>}
              </Fragment>;
            })}</tbody>
          </table>
        </ScrollableTable>
      )}

      {rejectTarget && <div className="mt-4 rounded-xl border border-border bg-card p-4 shadow-sm"><p className="text-sm font-medium">Reject booking for {rejectTarget.customerName || "this customer"}?</p><label className="mt-3 block text-sm font-medium" htmlFor="reject-reason">Rejection reason (optional)</label><Input id="reject-reason" className="mt-1" value={reason} onChange={e => setReason(e.target.value)} placeholder="e.g. Fully booked that day" /><div className="mt-3 flex gap-2"><Button variant="outline" className="rounded-full" onClick={() => setRejectTarget(null)}>Keep booking</Button><Button className="rounded-full" onClick={() => { setPending({ type: "reject", b: rejectTarget }); setRejectTarget(null); }}>Continue to confirm</Button></div></div>}
      <ConfirmDialog open={!!pending} onClose={() => setPending(null)} onConfirm={act} busy={busy}
        title={pending?.type === "accept" ? "Accept booking?" : pending?.type === "reject" ? "Reject booking?" : "Move booking forward?"}
        description={pending?.type === "accept" ? "This Pending booking will move to Confirmed and the customer will be notified." : pending?.type === "reject" ? "This Pending booking will be rejected and the customer will be notified with your reason." : `This booking will move one step to ${pending ? NEXT[pending.b.status] : ""}. Skipping a status is not allowed.`}
        confirmText={pending?.type === "accept" ? "Yes, accept" : pending?.type === "reject" ? "Yes, reject" : "Move forward"} />
      <p className="mt-4 text-sm"><Link className="text-primary hover:underline" href="/dashboard/manager/events">Open event tracking</Link></p>
    </DashboardShell>
  );
}
