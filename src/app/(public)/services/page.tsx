"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState, ErrorState, LoadingState, taka } from "@/components/dashboard/page-state";
import { Input } from "@/components/ui/input";

export default function ServicesPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const qs = new URLSearchParams({ limit: "50" });
      if (search) qs.set("search", search);
      if (category) qs.set("category", category);
      const res = await fetch(`${base}/api/packages?${qs}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Could not load packages");
      setItems(data.packages || []);
    } catch (e: any) { setError(e.message || "Could not load packages"); }
    finally { setLoading(false); }
  }, [search, category]);
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);

  return (
    <main className="bg-background py-12"><Container>
      <SectionHeading title="Catering Services" description="Browse verified catering packages, compare menus and per-person prices, then book in minutes." />
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <Input className="max-w-md rounded-full" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search packages…" aria-label="Search packages" />
        <Input className="max-w-xs rounded-full" value={category} onChange={e => setCategory(e.target.value)} placeholder="Category (e.g. Wedding)" aria-label="Filter by category" />
      </div>
      {loading ? <LoadingState /> : error ? <ErrorState message={error} retry={load} /> : items.length === 0 ? <EmptyState title="No packages found" text="Try a different search or category." /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{items.map((p: any) => (
          <Link key={String(p._id || p.id)} href={`/services/${String(p._id || p.id)}`} className="group rounded-xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            {p.image && <img src={p.image} alt="" className="mb-4 h-36 w-full rounded-lg object-cover" loading="lazy" />}
            <span className="flex items-start justify-between gap-2"><h2 className="font-heading text-lg font-semibold group-hover:text-primary">{p.name}</h2><StatusBadge status="Available" /></span>
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
            <p className="mt-3 text-sm"><strong>{taka(p.pricePerPerson)}</strong> / person · min {p.minimumGuests || 1} guests</p>
          </Link>
        ))}</div>
      )}
    </Container></main>
  );
}
