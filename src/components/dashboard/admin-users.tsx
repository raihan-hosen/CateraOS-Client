"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "./dashboard-shell";
import { ConfirmDialog } from "./confirm-dialog";
import { StatusBadge } from "./status-badge";
import { EmptyState, ErrorState, LoadingState } from "./page-state";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Action = { kind: "role" | "activate" | "deactivate" | "authorize"; user: any; role?: string };

export function AdminUsers({ kind }: { kind: "managers" | "customers" }) {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [action, setAction] = useState<Action | null>(null);
  const [busy, setBusy] = useState(false);
  const [detail, setDetail] = useState<any>(null);
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const d = await apiJson(`/api/admin/${kind}?limit=100${search ? `&search=${encodeURIComponent(search)}` : ""}`); setUsers(d.users || []); }
    catch (e: any) { setError(e?.data?.message || "Could not load users"); }
    finally { setLoading(false); }
  }, [kind, search]);
  useEffect(() => { load(); }, [load]);

  async function run() {
    if (!action) return; setBusy(true);
    try {
      const id = action.user.id || action.user._id;
      if (action.kind === "role") await apiJson(`/api/admin/users/${id}/role`, { method: "PATCH", body: JSON.stringify({ role: action.role }) });
      else if (action.kind === "authorize") await apiJson(`/api/admin/users/${id}/authorize-manager`, { method: "POST", body: "{}" });
      else await apiJson(`/api/admin/users/${id}/${action.kind}`, { method: "POST", body: "{}" });
      toast.success("User updated");
      setAction(null); await load();
    } catch (e: any) { toast.error(e?.data?.message || "Could not update user"); }
    finally { setBusy(false); }
  }
  async function view(u: any) {
    try { const d = await apiJson(`/api/admin/managers/${u.id || u._id}`); setDetail(d); }
    catch (e: any) { toast.error(e?.data?.message || "Could not load manager details"); }
  }

  const title = kind === "managers" ? "Managers" : "Customers";
  return (
    <DashboardShell defaultRole="admin">
      <SectionHeading title={title} description={kind === "managers" ? "Authorize, activate or deactivate managers. Deactivation blocks them immediately." : "Search customers and promote them to manager or admin."} />
      <form className="mb-5 max-w-md" onSubmit={e => { e.preventDefault(); load(); }}>
        <label className="sr-only" htmlFor="user-search">Search by name or email</label>
        <Input id="user-search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or email…" className="rounded-full" />
      </form>
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : users.length === 0 ? <EmptyState title={`No ${title.toLowerCase()} found`} /> : (
        <div className="grid gap-3 md:grid-cols-2">{users.map(u => (
          <article key={String(u._id || u.id)} className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate font-semibold">{u.name}</h3><p className="truncate text-sm text-muted-foreground">{u.email}</p>{u.businessName && <p className="text-sm">{u.businessName}</p>}</div><span className="flex shrink-0 flex-col items-end gap-1"><StatusBadge status={u.role} /><StatusBadge status={u.isActive === false ? "Unavailable" : "Available"} /></span></div>
            <div className="mt-4 flex flex-wrap gap-1">
              {kind === "customers" && <><Button size="sm" variant="outline" className="rounded-full" onClick={() => setAction({ kind: "authorize", user: u })}>Make manager</Button><Button size="sm" variant="outline" className="rounded-full" onClick={() => setAction({ kind: "role", user: u, role: "admin" })}>Make admin</Button></>}
              {kind === "managers" && <Button size="sm" variant="outline" className="rounded-full" onClick={() => view(u)}>View packages & bookings</Button>}
              {u.isActive === false ? <Button size="sm" className="rounded-full" onClick={() => setAction({ kind: "activate", user: u })}>Activate</Button> : <Button size="sm" variant="outline" className="rounded-full text-destructive" onClick={() => setAction({ kind: "deactivate", user: u })}>Deactivate</Button>}
            </div>
          </article>
        ))}</div>
      )}
      {detail && <section className="mt-6 rounded-xl border border-border bg-card p-5"><h2 className="font-heading text-lg font-semibold">Manager details</h2><p className="mt-2 text-sm">{detail.packages?.length || 0} packages · {detail.bookings?.length || 0} bookings shown</p><ul className="mt-3 space-y-1 text-sm text-muted-foreground">{(detail.packages || []).map((p: any) => <li key={String(p._id)}>{p.name} — {p.availability === false ? "hidden" : "available"}</li>)}</ul></section>}
      <ConfirmDialog open={!!action} onClose={() => setAction(null)} onConfirm={run} busy={busy}
        title={action?.kind === "deactivate" ? "Deactivate this user?" : action?.kind === "activate" ? "Activate this user?" : "Confirm role change"}
        description={action?.kind === "deactivate" ? "They will be blocked immediately on their next API request." : action?.kind === "role" ? `Change ${action.user.name} to ${action.role}?` : action?.kind === "authorize" ? `Authorize ${action.user.name} as a manager?` : "Activate this account?"}
        confirmText="Yes, continue" />
    </DashboardShell>
  );
}
