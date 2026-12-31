"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { ScrollableTable } from "@/components/dashboard/scrollable-table";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState, ErrorState, LoadingState, fmtDate, taka } from "@/components/dashboard/page-state";
import { ReviewForm } from "@/components/review-form";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const awaiting = (b: any) => b.status === "Completed" && !["Paid", "Refunded"].includes(b.paymentStatus);

export async function startPayment(bookingId: string) {
  const data = await apiJson(`/api/payments/initiate/${bookingId}`, { method: "POST", body: "{}" });
  if (data.gatewayUrl) window.location.href = data.gatewayUrl;
  else throw new Error("Gateway URL was not returned");
}

export default function Page() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [reviewId, setReviewId] = useState<string | null>(null);
  const [reportId, setReportId] = useState<string | null>(null);
  const [reportText, setReportText] = useState("");
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const d = await apiJson("/api/bookings?limit=100"); setBookings(d.bookings || []); }
    catch (e: any) { setError(e?.data?.message || "Could not load your bookings"); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function cancel() {
    if (!cancelId) return; setBusy(true);
    try { await apiJson(`/api/bookings/${cancelId}/cancel`, { method: "POST", body: "{}" }); toast.success("Booking cancelled"); setCancelId(null); await load(); }
    catch (e: any) { toast.error(e?.data?.message || "Could not cancel booking"); }
    finally { setBusy(false); }
  }
  async function pay(id: string) {
    const t = toast.loading("Starting secure payment…");
    try { await startPayment(id); }
    catch (e: any) { toast.error(e?.data?.message || "Could not start payment"); }
    finally { toast.dismiss(t); }
  }
  async function submitReport(id: string) {
    if (reportText.trim().length < 5) return toast.error("Please add a short description");
    try { await apiJson(`/api/bookings/${id}/report-issue`, { method: "POST", body: JSON.stringify({ description: reportText }) }); toast.success("Issue reported to the admin team"); setReportId(null); setReportText(""); }
    catch (e: any) { toast.error(e?.data?.message || "Could not report issue"); }
  }

  return (
    <DashboardShell defaultRole="customer">
      <SectionHeading title="My bookings" description="Track each request from Pending to Completed. Payment opens only after completion." />
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : bookings.length === 0 ? <EmptyState title="No bookings yet" text="Browse packages and choose Book This Package to make your first request." /> : (
        <ScrollableTable>
          <table className="w-full min-w-[820px] text-sm">
            <thead><tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground"><th className="px-4 py-3">Booking</th><th className="px-4 py-3">Event</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Guests</th><th className="px-4 py-3">Total</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Payment</th><th className="px-4 py-3">Actions</th></tr></thead>
            <tbody>{bookings.map((b: any) => {
              const id = String(b._id || b.id);
              return (
                <tr key={id} className="border-b border-border/60 hover:bg-muted/40">
                  <td className="px-4 py-3"><Link className="font-medium text-primary hover:underline" href={`/dashboard/customer/bookings/${id}`}>{b.packageSnapshot?.name || "Booking"}</Link><span className="block text-xs text-muted-foreground">{b.location}</span></td>
                  <td className="px-4 py-3">{b.eventType}</td><td className="px-4 py-3">{fmtDate(b.eventDate)}</td><td className="px-4 py-3">{b.guests}</td><td className="px-4 py-3 font-medium">{taka(b.totalAmount)}</td>
                  <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                  <td className="px-4 py-3"><StatusBadge status={b.paymentStatus} />{awaiting(b) && <span className="ml-2 text-xs font-medium text-primary">Awaiting Payment</span>}</td>
                  <td className="px-4 py-3"><div className="flex flex-wrap gap-1">
                    <Button variant="outline" size="sm" className="rounded-full" asChild><Link href={`/dashboard/customer/bookings/${id}`}>Details</Link></Button>
                    {awaiting(b) && <Button size="sm" className="rounded-full" onClick={() => pay(id)}>Pay Now</Button>}
                    {b.status === "Pending" && <Button variant="outline" size="sm" className="rounded-full text-destructive" onClick={() => setCancelId(id)}>Cancel</Button>}
                    {b.status === "Completed" && !b.reviewed && <Button variant="outline" size="sm" className="rounded-full" onClick={() => setReviewId(id)}>Review</Button>}
                    <Button variant="ghost" size="sm" className="rounded-full" onClick={() => setReportId(id)}>Report issue</Button>
                  </div></td>
                </tr>
              );
            })}</tbody>
          </table>
        </ScrollableTable>
      )}
      <ConfirmDialog open={!!cancelId} onClose={() => setCancelId(null)} onConfirm={cancel} busy={busy} title="Cancel this booking?" description="This Pending booking will be cancelled. This cannot be undone." confirmText="Yes, cancel booking" />
      {reviewId && <div className="mt-6"><ReviewForm bookingId={reviewId} onClose={() => setReviewId(null)} onSubmit={async () => { await load(); }} /></div>}
      {reportId && (
        <div className="mt-6 rounded-xl border border-border bg-card p-5">
          <h2 className="font-heading text-lg font-semibold">Report an issue</h2>
          <Textarea className="mt-3" value={reportText} onChange={e => setReportText(e.target.value)} placeholder="Briefly describe the problem (at least 5 characters)" rows={3} />
          <div className="mt-3 flex gap-2"><Button className="rounded-full" onClick={() => submitReport(reportId)}>Send report</Button><Button variant="outline" className="rounded-full" onClick={() => setReportId(null)}>Cancel</Button></div>
        </div>
      )}
    </DashboardShell>
  );
}
