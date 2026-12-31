"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

type Category = { name: string; description: string; image: string };

const FALLBACK_IMAGES: Record<string, string> = {
  Wedding: "/figma/category-wedding.jpg",
  Corporate: "/figma/category-corporate.jpg",
  Birthday: "/figma/category-birthday.jpg",
  Outdoor: "/figma/category-outdoor.jpg",
  "Family Gathering": "/figma/category-family.jpg",
};

export function HomeCategories() {
  const [items, setItems] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const res = await fetch(`${base}/api/categories`, { cache: "no-store" });
        const data = await res.json().catch(() => null);
        if (cancelled) return;
        const list = (data?.categories || []).map((c: any) => ({
          name: String(c.name || ""),
          description: String(c.description || ""),
          image: c.image || FALLBACK_IMAGES[c.name] || "/figma/category-wedding.jpg",
        })).filter((c: Category) => c.name);
        setItems(list);
      } catch {
        if (!cancelled) setItems([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5" aria-busy="true">
        {[1, 2, 3, 4, 5].map((i) => <Skeleton key={i} className="h-56 w-full rounded-xl" />)}
      </div>
    );
  }

  if (!items.length) {
    return <p className="rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center text-sm text-muted-foreground">No categories yet. Check back soon.</p>;
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {items.map((cat) => (
        <Link key={cat.name} href={`/services?category=${encodeURIComponent(cat.name)}`} className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <img src={cat.image} alt={`${cat.name} catering`} className="h-40 w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" />
          <span className="block p-4">
            <span className="block font-heading text-lg font-semibold group-hover:text-primary">{cat.name}</span>
            <span className="mt-1 block text-sm leading-5 text-muted-foreground">{cat.description || "Explore packages"}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
