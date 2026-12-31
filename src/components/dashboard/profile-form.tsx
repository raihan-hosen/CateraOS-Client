"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { DashboardShell } from "./dashboard-shell";
import { ErrorState, LoadingState } from "./page-state";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ProfileForm({ role }: { role: "customer" | "manager" }) {
  const [form, setForm] = useState({ name: "", businessName: "", description: "", phone: "", address: "", image: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    (async () => {
      try { const d = await apiJson("/api/profile/me"); const u = d.user; setEmail(u.email); setForm({ name: u.name || "", businessName: u.businessName || "", description: u.description || "", phone: u.phone || "", address: u.address || "", image: u.image || "" }); }
      catch (e: any) { setError(e?.data?.message || "Could not load profile"); }
      finally { setLoading(false); }
    })();
  }, []);

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (form.image) { try { const u = new URL(form.image); if (!["http:", "https:"].includes(u.protocol)) throw 0; } catch { e.image = "Enter a valid http(s) image URL"; } }
    if (form.phone && !/^[+()\-.\s\d]{6,25}$/.test(form.phone)) e.phone = "Enter a valid phone number";
    setErrors(e); return !Object.keys(e).length;
  }
  async function submit(ev: React.FormEvent) {
    ev.preventDefault(); if (!validate()) return; setBusy(true);
    try { await apiJson(`/api/profile/${role}`, { method: "PUT", body: JSON.stringify(form) }); toast.success("Profile updated"); }
    catch (e: any) { toast.error(e?.data?.message || "Could not update profile"); }
    finally { setBusy(false); }
  }
  const set = (k: string, v: string) => setForm({ ...form, [k]: v });

  return (
    <DashboardShell defaultRole={role}>
      <SectionHeading title={role === "manager" ? "Manager profile" : "My profile"} description="Email, role and account status cannot be changed here." />
      {loading ? <LoadingState /> : error ? <ErrorState message={error} /> : (
        <form onSubmit={submit} className="mx-auto grid w-full max-w-3xl gap-4 rounded-xl border border-border bg-card p-5 shadow-sm" noValidate>
          <div><label className="text-sm font-medium" htmlFor="pf-email">Email (fixed)</label><Input id="pf-email" value={email} disabled className="mt-1" /></div>
          <div><label className="text-sm font-medium" htmlFor="pf-name">Name *</label><Input id="pf-name" className="mt-1" value={form.name} onChange={e => set("name", e.target.value)} />{errors.name && <p className="mt-1 text-sm text-destructive">{errors.name}</p>}</div>
          {role === "manager" && (
            <>
              <div><label className="text-sm font-medium" htmlFor="pf-business">Business name</label><Input id="pf-business" className="mt-1" value={form.businessName} onChange={e => set("businessName", e.target.value)} placeholder="Your catering business" /></div>
              <div>
                <label className="text-sm font-medium" htmlFor="pf-desc">Catering description</label>
                <p className="mt-1 text-xs text-muted-foreground">Shown to customers on your packages and profile.</p>
                <Textarea id="pf-desc" className="mt-2 min-h-32" rows={5} value={form.description} onChange={e => set("description", e.target.value)} placeholder="Tell customers about your catering style, specialties, and service area." />
              </div>
            </>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="text-sm font-medium" htmlFor="pf-phone">Phone</label><Input id="pf-phone" className="mt-1" value={form.phone} onChange={e => set("phone", e.target.value)} />{errors.phone && <p className="mt-1 text-sm text-destructive">{errors.phone}</p>}</div>
            <div><label className="text-sm font-medium" htmlFor="pf-address">Address</label><Input id="pf-address" className="mt-1" value={form.address} onChange={e => set("address", e.target.value)} /></div>
          </div>
          <div><label className="text-sm font-medium" htmlFor="pf-image">Image URL</label><Input id="pf-image" className="mt-1" value={form.image} onChange={e => set("image", e.target.value)} placeholder="https://…" />{errors.image && <p className="mt-1 text-sm text-destructive">{errors.image}</p>}{form.image && !errors.image && <img src={form.image} alt="Profile preview" className="mt-3 h-24 w-24 rounded-full border border-border object-cover" onError={e => setErrors(x => ({ ...x, image: "That image URL did not load" }))} />}</div>
          <Button className="w-fit rounded-full" disabled={busy}>{busy ? "Saving…" : "Save profile"}</Button>
        </form>
      )}
    </DashboardShell>
  );
}
