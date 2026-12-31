"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState, ErrorState, LoadingState, taka } from "@/components/dashboard/page-state";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Page() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [removing, setRemoving] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const d = await apiJson(`/api/admin/packages?limit=100${search ? `&search=${encodeURIComponent(search)}` : ""}`); setItems(d.packages || []); }
    catch (e: any) { setError(e?.data?.message || "Could not load packages"); }
    finally { setLoading(false); }
  }, [search]);
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);

  async function hide(p: any) { try { await apiJson(`/api/admin/packages/${p._id}/hide`, { method: "POST", body: "{}" }); toast.success("Package hidden"); await load(); } catch (e: any) { toast.error(e?.data?.message || "Could not hide package"); } }
  async function remove() { if (!removing) return; setBusy(true); try { await apiJson(`/api/admin/packages/${removing._id}`, { method: "DELETE" }); toast.success("Package removed"); setRemoving(null); await load(); } catch (e: any) { toast.error(e?.data?.message || "Could not remove package"); } finally { setBusy(false); } }

  return (
    <DashboardShell defaultRole="admin">
      <SectionHeading title="All packages" description="View every package. Hide a package to stop new bookings, or remove it when it has no active bookings." />
      <Input className="mb-5 max-w-md rounded-full" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search packages…" aria-label="Search packages" />
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : items.length === 0 ? <EmptyState title="No packages found" /> : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{items.map(p => <article key={String(p._id)} className="rounded-xl border border-border bg-card p-4 shadow-sm"><div className="flex items-start justify-between gap-2"><h3 className="font-heading font-semibold">{p.name}</h3><StatusBadge status={p.availability === false ? "Unavailable" : "Available"} /></div><p className="mt-1 text-sm text-muted-foreground">{p.category} · {taka(p.pricePerPerson)}/person · min {p.minimumGuests}</p><div className="mt-3 flex gap-2"><Button size="sm" variant="outline" className="rounded-full" onClick={() => hide(p)}>Hide</Button><Button size="sm" variant="outline" className="rounded-full text-destructive" onClick={() => setRemoving(p)}>Remove</Button></div></article>)}</div>
      )}
      <ConfirmDialog open={!!removing} onClose={() => setRemoving(null)} onConfirm={remove} busy={busy} title="Remove this package?" description="Packages with active bookings cannot be removed. Existing bookings keep their saved snapshot regardless." confirmText="Yes, remove" />
    </DashboardShell>
  );
}
