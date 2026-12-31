"use client";

import { useCallback, useEffect, useState } from "react";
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

const awaiting = (b: any) => b.status === "Completed" && !["Paid", "Refunded"].includes(b.paymentStatus);

export default function Page() {
  const [items, setItems] = useState<any[]>([]);
  const [issues, setIssues] = useState<any[]>([]);
  const [managers, setManagers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ search: "", status: "", paymentStatus: "", managerId: "", from: "", to: "" });
  const [fraud, setFraud] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const qs = new URLSearchParams({ limit: "100" });
      Object.entries(filters).forEach(([k, v]) => { if (v) qs.set(k, v); });
      const [b, i, m] = await Promise.all([apiJson(`/api/admin/bookings?${qs}`), apiJson("/api/admin/booking-issues"), apiJson("/api/admin/managers?limit=100")]);
      setItems(b.bookings || []); setIssues(i.issues || []); setManagers(m.users || []);
    } catch (e: any) { setError(e?.data?.message || "Could not load bookings"); }
    finally { setLoading(false); }
  }, [filters]);
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);

  async function cancelFraud() {
    if (!fraud) return; setBusy(true);
    try { await apiJson(`/api/admin/bookings/${fraud._id || fraud.id}/cancel-fraudulent`, { method: "POST", body: JSON.stringify({ reason: "Cancelled by admin (fraudulent booking)" }) }); toast.success("Booking cancelled"); setFraud(null); await load(); }
    catch (e: any) { toast.error(e?.data?.message || "Could not cancel booking"); }
    finally { setBusy(false); }
  }
  async function resolve(issue: any) { try { await apiJson(`/api/admin/booking-issues/${issue._id}/resolve`, { method: "POST", body: JSON.stringify({ resolution: "Reviewed and resolved by admin" }) }); toast.success("Issue resolved"); await load(); } catch (e: any) { toast.error(e?.data?.message || "Could not resolve issue"); } }

  const set = (k: string, v: string) => setFilters(f => ({ ...f, [k]: v }));
  const selectCls = "w-full rounded-full border border-border bg-card px-4 py-2 text-sm";

  return (
    <DashboardShell defaultRole="admin">
      <SectionHeading title="All bookings" description="Search and filter every booking. Completed bookings that are not Paid or Refunded are highlighted as Awaiting Payment." />
      <div className="mb-5 grid gap-3 rounded-xl border border-border bg-card p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-sm font-medium">Search<Input className="mt-1 rounded-full" value={filters.search} onChange={e => set("search", e.target.value)} placeholder="Customer, event, location…" /></label>
        <label className="text-sm font-medium">Manager<select className={`${selectCls} mt-1`} value={filters.managerId} onChange={e => set("managerId", e.target.value)}><option value="">All managers</option>{managers.map(m => <option key={String(m._id || m.id)} value={String(m._id || m.id)}>{m.name}</option>)}</select></label>
        <label className="text-sm font-medium">Booking status<select className={`${selectCls} mt-1`} value={filters.status} onChange={e => set("status", e.target.value)}><option value="">All</option>{["Pending", "Confirmed", "Preparation", "In Progress", "Completed", "Rejected", "Cancelled"].map(s => <option key={s}>{s}</option>)}</select></label>
        <label className="text-sm font-medium">Payment status<select className={`${selectCls} mt-1`} value={filters.paymentStatus} onChange={e => set("paymentStatus", e.target.value)}><option value="">All</option>{["Pending", "Paid", "Failed", "Refunded"].map(s => <option key={s}>{s}</option>)}</select></label>
        <label className="text-sm font-medium">From date<input type="date" className={`${selectCls} mt-1`} value={filters.from} onChange={e => set("from", e.target.value)} /></label>
        <label className="text-sm font-medium">To date<input type="date" className={`${selectCls} mt-1`} value={filters.to} onChange={e => set("to", e.target.value)} /></label>
      </div>

      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : items.length === 0 ? <EmptyState title="No bookings match" text="Try different filters." /> : (
        <ScrollableTable><table className="w-full min-w-[980px] text-sm"><thead><tr className="border-b border-border text-left text-xs uppercase text-muted-foreground"><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Event</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Package</th><th className="px-4 py-3">Total</th><th className="px-4 py-3">Booking status</th><th className="px-4 py-3">Payment</th><th className="px-4 py-3">Action</th></tr></thead><tbody>
          {items.map((b: any) => <tr key={String(b._id || b.id)} className={`border-b border-border/60 ${awaiting(b) ? "bg-primary/5" : ""}`}><td className="px-4 py-3 font-medium">{b.customerName || b.customerId}</td><td className="px-4 py-3">{b.eventType}<span className="block text-xs text-muted-foreground">{b.location} · {b.guests} guests</span></td><td className="px-4 py-3">{fmtDate(b.eventDate)}</td><td className="px-4 py-3">{b.packageSnapshot?.name}</td><td className="px-4 py-3">{taka(b.totalAmount)}</td><td className="px-4 py-3"><StatusBadge status={b.status} /></td><td className="px-4 py-3"><StatusBadge status={b.paymentStatus} />{awaiting(b) && <span className="ml-2 font-medium text-primary">Awaiting Payment</span>}</td><td className="px-4 py-3">{!["Cancelled", "Rejected", "Completed"].includes(b.status) && b.paymentStatus !== "Paid" && <Button size="sm" variant="outline" className="rounded-full text-destructive" onClick={() => setFraud(b)}>Cancel fraudulent</Button>}</td></tr>)}
        </tbody></table></ScrollableTable>
      )}

      <section className="mt-8" aria-label="Reported booking issues">
        <h2 className="mb-3 font-heading text-xl font-semibold">Reported issues</h2>
        {issues.length === 0 ? <EmptyState title="No reported issues" /> : <div className="space-y-3">{issues.map((i: any) => <article key={String(i._id)} className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-border bg-card p-4 shadow-sm"><div><p className="text-sm">{i.description}</p><p className="mt-1 text-xs text-muted-foreground">Booking {String(i.bookingId).slice(-6)} · {fmtDate(i.createdAt)}</p></div><span className="flex items-center gap-2"><StatusBadge status={i.status} />{i.status !== "Resolved" && <Button size="sm" className="rounded-full" onClick={() => resolve(i)}>Resolve</Button>}</span></article>)}</div>}
      </section>

      <ConfirmDialog open={!!fraud} onClose={() => setFraud(null)} onConfirm={cancelFraud} busy={busy} title="Cancel this booking?" description="Only use for fraudulent bookings. A Paid booking must be refunded first and cannot be cancelled here." confirmText="Yes, cancel booking" />
    </DashboardShell>
  );
}
