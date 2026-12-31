"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

export function Testimonials() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    (async () => {
      try {
        const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const res = await fetch(`${base}/api/profile/testimonials`);
        const data = await res.json().catch(() => null);
        if (res.ok && data?.testimonials?.length) setItems(data.testimonials);
      } catch { /* testimonials appear only when reviews exist */ }
    })();
  }, []);
  if (!items.length) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.slice(0, 3).map((r: any) => (
        <figure key={String(r._id || r.id)} className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <span className="flex gap-0.5" aria-label={`${r.rating} out of 5 stars`}>{Array.from({ length: r.rating || 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}</span>
          <blockquote className="mt-3 text-sm leading-6 text-muted-foreground">“{r.comment}”</blockquote>
          <figcaption className="mt-3 text-sm font-medium">{r.customerName || "CateraOS customer"}</figcaption>
        </figure>
      ))}
    </div>
  );
}
