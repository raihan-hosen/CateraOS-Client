"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { taka } from "@/components/dashboard/page-state";

interface Package {
  id: string;
  name: string;
  description: string;
  category: string;
  pricePerPerson: number;
  minimumGuests: number;
  image: string;
}

const FALLBACK: Package[] = [
  { id: "featured-biryani", name: "Signature Biryani Feast", description: "Slow-cooked biryani with rich curries, raita and traditional sweets for celebrations.", category: "Wedding", pricePerPerson: 500, minimumGuests: 50, image: "/figma/featured-biryani.jpg" },
  { id: "featured-grilled", name: "Grilled Chicken Platter", description: "Herb-grilled chicken, chef's rice, seasonal vegetables and house sauce.", category: "Corporate", pricePerPerson: 450, minimumGuests: 20, image: "/figma/featured-grilled.jpg" },
  { id: "featured-curry", name: "Home-Style Curry & Rice", description: "Comforting curries, steamed rice, flatbread and fresh salad — made for sharing.", category: "Family Gathering", pricePerPerson: 350, minimumGuests: 10, image: "/figma/featured-curry.jpg" },
];

export function HomeFeatured() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const res = await fetch(`${base}/api/packages?limit=3`, { credentials: "include" });
        const data = await res.json().catch(() => null);
        if (cancelled) return;
        const list = (data?.packages || []).map((p: any, i: number) => ({
          id: String(p._id || p.id),
          name: p.name || "Package",
          description: p.description || "",
          category: p.category || "General",
          pricePerPerson: Number(p.pricePerPerson || 0),
          minimumGuests: Number(p.minimumGuests || 1),
          image: p.image || p.images?.[0] || FALLBACK[i % FALLBACK.length].image,
        }));
        setPackages(list.length ? list : FALLBACK);
      } catch {
        if (!cancelled) setPackages(FALLBACK);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
        {[1, 2, 3].map(i => <div key={i} className="overflow-hidden rounded-xl border border-border bg-card"><Skeleton className="h-52 w-full" /><div className="space-y-3 p-5"><Skeleton className="h-4 w-24" /><Skeleton className="h-6 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-10 w-32 rounded-full" /></div></div>)}
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {packages.map(pkg => (
        <article key={pkg.id} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <img src={pkg.image} alt={pkg.name} className="h-52 w-full object-cover transition duration-300 group-hover:scale-[1.03]" loading="lazy" />
          <div className="flex flex-1 flex-col p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-olive">{pkg.category}</p>
            <h3 className="mt-1.5 font-heading text-xl font-semibold leading-snug">{pkg.name}</h3>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{pkg.description}</p>
            <div className="mt-4 flex items-end justify-between gap-3 border-t border-border pt-4">
              <p className="text-sm"><span className="font-heading text-xl font-semibold text-primary">{taka(pkg.pricePerPerson)}</span> <span className="text-muted-foreground">/ person</span><span className="block text-xs text-muted-foreground">min {pkg.minimumGuests} guests</span></p>
              <Button asChild size="sm" className="rounded-full px-4">
                <Link href={pkg.id.startsWith("featured-") ? "/services" : `/services/${pkg.id}`} aria-label={`View ${pkg.name}`}>View Package</Link>
              </Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
