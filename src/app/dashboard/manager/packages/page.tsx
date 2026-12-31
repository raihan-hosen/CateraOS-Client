"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState, ErrorState, LoadingState, taka } from "@/components/dashboard/page-state";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CATS = ["Appetizer", "Main Course", "Dessert", "Beverage"] as const;
type Item = { category: string; name: string; description: string; price: number };
const blankForm = () => ({ name: "", description: "", category: "", pricePerPerson: "", minimumGuests: "1", availability: true, image: "", menuItems: [] as Item[] });

function flatten(pkg: any): Item[] {
  if (!Array.isArray(pkg?.menuItems)) return [];
  if (pkg.menuItems[0]?.items) return pkg.menuItems.flatMap((c: any) => (c.items || []).map((i: any) => ({ category: c.category, name: i.name || "", description: i.description || "", price: Number(i.price || 0) })));
  return pkg.menuItems.map((i: any) => ({ category: i.category, name: i.name || "", description: i.description || "", price: Number(i.price || 0) }));
}

export default function Page() {
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(blankForm());
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [seeMenu, setSeeMenu] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { const d = await apiJson("/api/packages/manager"); setPackages(d.packages || []); }
    catch (e: any) { setError(e?.data?.message || "Could not load packages"); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", h); return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const edit = (p: any) => {
    setEditingId(String(p._id || p.id));
    setForm({ name: p.name || "", description: p.description || "", category: p.category || "", pricePerPerson: String(p.pricePerPerson || ""), minimumGuests: String(p.minimumGuests || 1), availability: p.availability !== false, image: p.image || "", menuItems: flatten(p) });
    setDirty(false); window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const set = (k: string, v: any) => { setForm(f => ({ ...f, [k]: v })); setDirty(true); };
  const setItem = (idx: number, k: keyof Item, v: any) => { setForm(f => ({ ...f, menuItems: f.menuItems.map((it, i) => i === idx ? { ...it, [k]: v } : it) })); setDirty(true); };

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const payload = { ...form, pricePerPerson: Number(form.pricePerPerson), minimumGuests: Number(form.minimumGuests), menuItems: form.menuItems.filter(i => i.name.trim()) };
    if (!payload.name.trim() || !payload.description.trim() || !payload.category.trim() || !(payload.pricePerPerson > 0)) return toast.error("Name, description, category and a positive price are required");
    for (const c of CATS) if (!payload.menuItems.some(i => i.category === c)) return toast.error(`Add at least one ${c} menu item`);
    setBusy(true);
    try {
      if (editingId) await apiJson(`/api/packages/${editingId}`, { method: "PUT", body: JSON.stringify(payload) });
      else await apiJson("/api/packages", { method: "POST", body: JSON.stringify(payload) });
      toast.success(editingId ? "Package updated" : "Package created");
      setEditingId(null); setForm(blankForm()); setDirty(false); await load();
    } catch (err: any) { toast.error(err?.data?.message || "Could not save package"); }
    finally { setBusy(false); }
  }

  async function remove() {
    if (!deleteId) return; setBusy(true);
    try { await apiJson(`/api/packages/${deleteId}`, { method: "DELETE" }); toast.success("Package deleted"); setDeleteId(null); await load(); }
    catch (err: any) { toast.error(err?.data?.message || "Could not delete package"); }
    finally { setBusy(false); }
  }

  const grouped = useMemo(() => packages.map(p => ({ pkg: p, items: flatten(p) })), [packages]);

  return (
    <DashboardShell defaultRole="manager">
      <SectionHeading title="My packages" description="Create and maintain packages and their menus in one form. Existing bookings keep their old price and menu snapshot." />
      <form onSubmit={save} className="mb-8 grid gap-4 rounded-xl border border-border bg-card p-5 shadow-sm" aria-label="Package form">
        <h2 className="font-heading text-lg font-semibold">{editingId ? "Edit package" : "Create package"}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">Name<Input className="mt-1" value={form.name} onChange={e => set("name", e.target.value)} required /></label>
          <label className="text-sm font-medium">Category<Input className="mt-1" value={form.category} onChange={e => set("category", e.target.value)} placeholder="Wedding" required /></label>
          <label className="text-sm font-medium">Price per person (৳)<Input className="mt-1" type="number" min="1" value={form.pricePerPerson} onChange={e => set("pricePerPerson", e.target.value)} required /></label>
          <label className="text-sm font-medium">Minimum guests<Input className="mt-1" type="number" min="1" value={form.minimumGuests} onChange={e => set("minimumGuests", e.target.value)} required /></label>
          <label className="text-sm font-medium">Image URL (optional)<Input className="mt-1" value={form.image} onChange={e => set("image", e.target.value)} placeholder="https://…" /></label>
          <label className="flex items-end gap-2 text-sm font-medium"><input type="checkbox" className="h-5 w-5 accent-[#C2410C]" checked={form.availability} onChange={e => set("availability", e.target.checked)} /> Available for booking</label>
        </div>
        <label className="text-sm font-medium">Description<Textarea className="mt-1" rows={3} value={form.description} onChange={e => set("description", e.target.value)} required /></label>

        <div className="rounded-lg bg-muted/50 p-4">
          <h3 className="font-medium">Menu items</h3>
          <p className="mt-1 text-xs text-muted-foreground">Add at least one item in each category: {CATS.join(", ")}.</p>
          <div className="mt-3 flex flex-wrap gap-2">{CATS.map(c => <Button key={c} type="button" variant="outline" size="sm" className="rounded-full" onClick={() => set("menuItems", [...form.menuItems, { category: c, name: "", description: "", price: 0 }])}>+ {c}</Button>)}</div>
          <div className="mt-4 space-y-2">{form.menuItems.map((item, idx) => (
            <div key={idx} className="grid gap-2 rounded-lg bg-card p-3 sm:grid-cols-[150px_1fr_1fr_110px_auto]">
              <select aria-label="Category" className="rounded-full border border-border bg-card px-3 py-2 text-sm" value={item.category} onChange={e => setItem(idx, "category", e.target.value)}>{CATS.map(c => <option key={c}>{c}</option>)}</select>
              <Input aria-label="Item name" placeholder="Item name" value={item.name} onChange={e => setItem(idx, "name", e.target.value)} />
              <Input aria-label="Description" placeholder="Description" value={item.description} onChange={e => setItem(idx, "description", e.target.value)} />
              <Input aria-label="Price" type="number" min="0" value={item.price} onChange={e => setItem(idx, "price", Number(e.target.value))} />
              <Button type="button" variant="outline" size="sm" className="rounded-full text-destructive" onClick={() => set("menuItems", form.menuItems.filter((_, i) => i !== idx))}>Remove</Button>
            </div>
          ))}</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="submit" className="rounded-full" disabled={busy}>{busy ? "Saving…" : editingId ? "Update package" : "Create package"}</Button>
          {editingId && <Button type="button" variant="outline" className="rounded-full" onClick={() => { setEditingId(null); setForm(blankForm()); setDirty(false); }}>Cancel edit</Button>}
          {dirty && <span className="text-sm text-muted-foreground">You have unsaved changes.</span>}
        </div>
        <p className="text-xs text-muted-foreground">Note: changing price or menu never changes existing bookings — they keep the price and menu saved at booking time.</p>
      </form>

      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : grouped.length === 0 ? <EmptyState title="No packages yet" text="Create your first package with the form above." /> : (
        <section aria-label="Existing packages"><h2 className="mb-4 font-heading text-xl font-semibold">Existing packages</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{grouped.map(({ pkg: p, items }) => (
            <article key={String(p._id || p.id)} className="rounded-xl border border-border bg-card p-5 shadow-sm">
              {p.image && <img src={p.image} alt="" className="mb-3 h-32 w-full rounded-lg object-cover" loading="lazy" />}
              <div className="flex items-start justify-between gap-2"><h3 className="font-heading text-lg font-semibold">{p.name}</h3><StatusBadge status={p.availability === false ? "Unavailable" : "Available"} /></div>
              <p className="mt-2 text-sm"><strong>{taka(p.pricePerPerson)}</strong> / person · min {p.minimumGuests} guests</p>
              <p className="text-sm text-muted-foreground">{p.category}</p>
              <Button variant="link" className="mt-2 h-auto px-0 text-primary" onClick={() => setSeeMenu(seeMenu === String(p._id) ? null : String(p._id))}>{seeMenu === String(p._id) ? "Hide full menu" : "View full menu"}</Button>
              {seeMenu === String(p._id) && <div className="mt-2 space-y-3 rounded-lg bg-muted/50 p-3 text-sm">{CATS.map(c => <div key={c}><p className="font-semibold text-primary">{c}</p><ul className="mt-1 space-y-1">{items.filter(i => i.category === c).map((i, ix) => <li key={ix}>{i.name} — {i.description} <span className="text-muted-foreground">({taka(i.price)})</span></li>)}</ul></div>)}</div>}
              <div className="mt-4 flex gap-2"><Button variant="outline" size="sm" className="rounded-full" onClick={() => edit(p)}>Edit</Button><Button variant="outline" size="sm" className="rounded-full text-destructive" onClick={() => setDeleteId(String(p._id || p.id))}>Delete</Button></div>
            </article>
          ))}</div>
        </section>
      )}
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={remove} busy={busy} title="Delete this package?" description="This permanently removes the package. Packages with active bookings cannot be deleted; hide them instead. Existing bookings always keep their saved price and menu." confirmText="Yes, delete package" />
    </DashboardShell>
  );
}
