"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState, ErrorState, LoadingState, fmtDate } from "@/components/dashboard/page-state";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";

export default function Page() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const d = await apiJson("/api/notifications"); setItems(d.notifications || []); }
    catch (e: any) { setError(e?.data?.message || "Could not load notifications"); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);
  async function read(id: string) {
    setItems(xs => xs.map(x => String(x._id || x.id) === id ? { ...x, read: true } : x));
    try { await apiJson(`/api/notifications/${id}/read`, { method: "POST", body: "{}" }); } catch { toast.error("Could not mark as read"); load(); }
  }
  return (
    <DashboardShell defaultRole="customer">
      <SectionHeading title="Notifications" description="Booking, payment and account updates. This page refreshes when you reopen it; the bell also polls every 30 seconds." />
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : items.length === 0 ? <EmptyState title="No notifications" text="Updates about your bookings and payments will appear here." /> : (
        <div className="space-y-3">{items.map(n => <button key={String(n._id || n.id)} onClick={() => read(String(n._id || n.id))} className={`block w-full rounded-xl border border-border bg-card p-4 text-left shadow-sm hover:bg-muted/50 ${n.read ? "opacity-70" : ""}`}><span className="flex items-center justify-between gap-3"><strong className="text-sm">{n.title}</strong><span className="text-xs text-muted-foreground">{fmtDate(n.createdAt)}</span></span><span className="mt-1 block text-sm text-muted-foreground">{n.message}</span></button>)}</div>
      )}
      <Button variant="outline" className="mt-4 rounded-full" onClick={load}>Refresh</Button>
    </DashboardShell>
  );
}
