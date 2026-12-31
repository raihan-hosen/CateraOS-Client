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

export default function Page() {
  const [items, setItems] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [refund, setRefund] = useState<any>(null);
  const [confirmRefund, setConfirmRefund] = useState(false);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const qs = new URLSearchParams({ limit: "100" }); if (status) qs.set("status", status); if (search) qs.set("search", search);
      const [t, s] = await Promise.all([apiJson(`/api/transactions?${qs}`), apiJson("/api/transactions/revenue/stats")]);
      setItems(t.transactions || []); setStats(s);
    } catch (e: any) { setError(e?.data?.message || "Could not load transactions"); }
    finally { setLoading(false); }
  }, [status, search]);
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);

  async function doRefund() {
    if (!refund) return;
    if (!reason.trim()) return toast.error("A refund reason is required");
    setBusy(true);
    try { await apiJson(`/api/transactions/${refund.transactionId}/refund`, { method: "POST", body: JSON.stringify({ reason }) }); toast.success("Refund accepted by gateway"); setRefund(null); setConfirmRefund(false); setReason(""); await load(); }
    catch (e: any) { toast.error(e?.data?.message || "Refund failed"); }
    finally { setBusy(false); }
  }

  return (
    <DashboardShell defaultRole="admin">
      <SectionHeading title="Transactions" description="Monitor money across the platform. Refunds are only marked Refunded after the SSLCommerz gateway accepts them." />
      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Total revenue (Paid)</p><p className="mt-1 font-heading text-2xl font-semibold">{taka(stats.totalRevenue)}</p></div>
        <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Completed unpaid</p><p className="mt-1 font-heading text-2xl font-semibold">{stats.awaitingPayment ?? 0}</p></div>
        <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Paid transactions</p><p className="mt-1 font-heading text-2xl font-semibold">{stats.byStatus?.Paid ?? 0}</p></div>
      </div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <Input className="max-w-sm rounded-full" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search transaction ID…" aria-label="Search transaction ID" />
        <select className="w-full max-w-xs rounded-full border border-border bg-card px-4 py-2 text-sm" value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter by status"><option value="">All statuses</option>{["Pending", "Paid", "Failed", "Refunded"].map(s => <option key={s}>{s}</option>)}</select>
      </div>
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : items.length === 0 ? <EmptyState title="No transactions match" /> : (
        <ScrollableTable><table className="w-full min-w-[860px] text-sm"><thead><tr className="border-b border-border text-left text-xs uppercase text-muted-foreground"><th className="px-4 py-3">Transaction</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Method</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Action</th></tr></thead><tbody>
          {items.map(t => <tr key={String(t._id || t.transactionId)} className="border-b border-border/60"><td className="px-4 py-3 font-medium">{t.transactionId}<span className="block text-xs font-normal text-muted-foreground">Booking {String(t.bookingId || "").slice(-6)}</span></td><td className="px-4 py-3">{taka(t.amount)} {t.currency || "BDT"}</td><td className="px-4 py-3">{t.paymentMethod || "SSLCommerz"}</td><td className="px-4 py-3">{fmtDate(t.paidAt || t.createdAt)}</td><td className="px-4 py-3"><StatusBadge status={t.status} /></td><td className="px-4 py-3">{t.status === "Paid" && <Button size="sm" variant="outline" className="rounded-full text-destructive" onClick={() => { setRefund(t); setReason(""); setConfirmRefund(false); }}>Refund</Button>}</td></tr>)}
        </tbody></table></ScrollableTable>
      )}
      {refund && <div className="mt-4 max-w-md rounded-xl border border-border bg-card p-4 shadow-sm"><p className="text-sm font-medium">Refund {refund.transactionId}?</p><label className="mt-3 block text-sm font-medium" htmlFor="refund-reason">Refund reason *</label><Input id="refund-reason" className="mt-1" value={reason} onChange={e => setReason(e.target.value)} placeholder="Why is this being refunded?" /><div className="mt-3 flex gap-2"><Button variant="outline" className="rounded-full" onClick={() => { setRefund(null); setReason(""); }}>Cancel</Button><Button className="rounded-full" onClick={() => { if (!reason.trim()) return toast.error("A refund reason is required"); setConfirmRefund(true); }}>Continue to confirm</Button></div></div>}
      <ConfirmDialog open={confirmRefund && !!refund} onClose={() => setConfirmRefund(false)} onConfirm={doRefund} busy={busy} title="Refund this transaction?" description="The booking becomes Refunded only if the gateway accepts the refund; a transaction can only be refunded once." confirmText="Yes, refund" />
    </DashboardShell>
  );
}
