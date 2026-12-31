"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState, ErrorState, LoadingState, taka } from "@/components/dashboard/page-state";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { BookingRequestForm } from "@/components/booking-request-form";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";

export default function Page() {
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<any>(null);
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await fetch(`${base}/api/packages?limit=50`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Could not load packages");
      setPackages(data.packages || []);
    } catch (e: any) { setError(e.message || "Could not load packages"); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("package");
    if (id && packages.length) { const found = packages.find(p => String(p._id || p.id) === id); if (found) setSelected(found); }
  }, [packages]);

  return (
    <DashboardShell defaultRole="customer">
      <SectionHeading title="Packages" description="Available catering packages. Prices shown are per person; your booking total is calculated by the server." />
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : packages.length === 0 ? <EmptyState title="No packages available" text="Please check back later." /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {packages.map((p: any) => (
            <article key={String(p._id || p.id)} className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm">
              {p.image ? <img src={p.image} alt={p.name} className="mb-4 h-36 w-full rounded-lg object-cover" loading="lazy" /> : null}
              <div className="flex items-start justify-between gap-3"><h3 className="font-heading text-lg font-semibold">{p.name}</h3><StatusBadge status={p.availability === false ? "Unavailable" : "Available"} /></div>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.description}</p>
              <p className="mt-3 text-sm"><strong className="text-base">{taka(p.pricePerPerson)}</strong> / person · min {p.minimumGuests || 1} guests</p>
              <div className="mt-4 flex flex-1 flex-wrap content-end gap-2">
                <Button className="rounded-full" onClick={() => setSelected(p)}>Book This Package</Button>
                <a className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-muted" href={`/services/${String(p._id || p.id)}`}>View menu</a>
              </div>
            </article>
          ))}
        </div>
      )}
      {selected && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/45 p-3 sm:items-center" role="dialog" aria-modal="true" aria-label={`Book ${selected.name}`}>
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-xl bg-card p-5 shadow-xl">
            <BookingRequestForm packageId={String(selected._id || selected.id)} packageName={selected.name} pricePerPerson={selected.pricePerPerson} minimumGuests={selected.minimumGuests} onClose={() => setSelected(null)} />
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
