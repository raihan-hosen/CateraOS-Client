"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { EmptyState, ErrorState, LoadingState } from "@/components/dashboard/page-state";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Page() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", description: "", image: "" });
  const [editId, setEditId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const d = await apiJson("/api/categories"); setItems(d.categories || []); }
    catch (e: any) { setError(e?.data?.message || "Could not load categories"); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function save(e: React.FormEvent) {
    e.preventDefault(); if (!form.name.trim()) return toast.error("Name is required"); setBusy(true);
    try {
      if (editId) await apiJson(`/api/categories/${editId}`, { method: "PUT", body: JSON.stringify(form) });
      else await apiJson("/api/categories", { method: "POST", body: JSON.stringify(form) });
      toast.success("Category saved"); setForm({ name: "", description: "", image: "" }); setEditId(null); await load();
    } catch (err: any) { toast.error(err?.data?.message || "Could not save category"); }
    finally { setBusy(false); }
  }
  async function remove() {
    if (!deleteId) return; setBusy(true);
    try { await apiJson(`/api/categories/${deleteId}`, { method: "DELETE", body: "{}" }); toast.success("Category deleted"); setDeleteId(null); await load(); }
    catch (err: any) { toast.error(err?.data?.message || "Could not delete category"); }
    finally { setBusy(false); }
  }

  return (
    <DashboardShell defaultRole="admin">
      <SectionHeading title="Categories" description="Package categories used across the site. A category in use cannot be deleted — the server will explain why." />
      <form onSubmit={save} className="mb-6 grid max-w-2xl gap-3 rounded-xl border border-border bg-card p-5 shadow-sm">
        <h2 className="font-heading text-lg font-semibold">{editId ? "Edit category" : "New category"}</h2>
        <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Category name" aria-label="Category name" required />
        <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Description (optional)" rows={2} />
        <Input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="Image URL (optional)" />
        <div className="flex gap-2"><Button className="rounded-full" disabled={busy}>{busy ? "Saving…" : editId ? "Update" : "Create"}</Button>{editId && <Button type="button" variant="outline" className="rounded-full" onClick={() => { setEditId(null); setForm({ name: "", description: "", image: "" }); }}>Cancel</Button>}</div>
      </form>
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : items.length === 0 ? <EmptyState title="No categories yet" /> : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{items.map(c => <article key={String(c._id || c.id)} className="rounded-xl border border-border bg-card p-4 shadow-sm"><h3 className="font-heading text-lg font-semibold capitalize">{c.name}</h3><p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{c.description || "No description"}</p><div className="mt-3 flex gap-2"><Button size="sm" variant="outline" className="rounded-full" onClick={() => { setEditId(String(c._id || c.id)); setForm({ name: c.name || "", description: c.description || "", image: c.image || "" }); }}>Edit</Button><Button size="sm" variant="outline" className="rounded-full text-destructive" onClick={() => setDeleteId(String(c._id || c.id))}>Delete</Button></div></article>)}</div>
      )}
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={remove} busy={busy} title="Delete category?" description="If packages use this category, the server will block the delete and show the reason." confirmText="Yes, delete" />
    </DashboardShell>
  );
}
