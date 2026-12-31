"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState, ErrorState, LoadingState, fmtDate, taka } from "@/components/dashboard/page-state";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";

const NEXT: Record<string, string> = { Confirmed: "Preparation", Preparation: "In Progress", "In Progress": "Completed" };

export default function Page() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [target, setTarget] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const d = await apiJson("/api/bookings?limit=100"); setBookings((d.bookings || []).filter((b: any) => !["Pending", "Rejected", "Cancelled"].includes(b.status))); }
    catch (e: any) { setError(e?.data?.message || "Could not load events"); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const groups = useMemo(() => ({
    Upcoming: bookings.filter(b => ["Confirmed", "Preparation"].includes(b.status)),
    Ongoing: bookings.filter(b => b.status === "In Progress"),
    Completed: bookings.filter(b => b.status === "Completed"),
  }), [bookings]);

  async function move() {
    if (!target) return; setBusy(true);
    try { await apiJson(`/api/bookings/${target._id || target.id}/move`, { method: "POST", body: "{}" }); toast.success("Event status updated"); setTarget(null); await load(); }
    catch (e: any) { toast.error(e?.data?.message || "Could not update status"); }
    finally { setBusy(false); }
  }

  return (
    <DashboardShell defaultRole="manager">
      <SectionHeading title="Events" description="Upcoming, ongoing and completed events for your packages. Use the one next status button on each event." />
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : (
        <div className="space-y-8">
          {(Object.entries(groups) as [string, any[]][]).map(([name, list]) => (
            <section key={name} aria-label={name}>
              <h2 className="mb-3 font-heading text-xl font-semibold">{name} <span className="text-base font-normal text-muted-foreground">({list.length})</span></h2>
              {list.length === 0 ? <EmptyState title={`No ${name.toLowerCase()} events`} /> : <div className="grid gap-3 md:grid-cols-2">{list.map((b: any) => (
                <article key={String(b._id || b.id)} className="rounded-xl border border-border bg-card p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{b.eventType} · {b.packageSnapshot?.name || "Package"}</h3><p className="mt-1 text-sm text-muted-foreground">{b.customerName || "Customer"} · {fmtDate(b.eventDate)} · {b.location} · {b.guests} guests · {taka(b.totalAmount)}</p></div><StatusBadge status={b.status} /></div>
                  {NEXT[b.status] && <Button size="sm" className="mt-4 rounded-full" onClick={() => setTarget(b)}>Move to {NEXT[b.status]}</Button>}
                  {name === "Completed" && <p className="mt-3 text-sm text-muted-foreground">Payment: {b.paymentStatus}</p>}
                </article>
              ))}</div>}
            </section>
          ))}
        </div>
      )}
      <ConfirmDialog open={!!target} onClose={() => setTarget(null)} onConfirm={move} busy={busy} title="Update event status?" description={target ? `Move this event from ${target.status} to ${NEXT[target.status] || ""}?` : ""} confirmText="Yes, move forward" />
    </DashboardShell>
  );
}
