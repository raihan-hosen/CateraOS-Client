"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";

const AVATARS = ["/figma/avatar-1.jpg", "/figma/avatar-2.jpg", "/figma/avatar-3.jpg"];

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
    <section className="border-t border-border py-16 sm:py-20" aria-label="Client testimonials">
      <Container>
        <SectionHeading align="left" title="Loved by hosts across Bangladesh" description="Real reviews from completed CateraOS bookings." className="mb-8" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.slice(0, 3).map((r: any, i: number) => (
            <figure key={String(r._id || r.id)} className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm">
              <span className="flex gap-0.5" aria-label={`${r.rating} out of 5 stars`}>{Array.from({ length: r.rating || 5 }).map((_, ix) => <Star key={ix} className="h-4 w-4 fill-primary text-primary" />)}</span>
              <blockquote className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">“{r.comment}”</blockquote>
              <figcaption className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                <img src={r.image || AVATARS[i % AVATARS.length]} alt="" className="h-10 w-10 rounded-full object-cover" loading="lazy" />
                <span><span className="block text-sm font-semibold">{r.customerName || "CateraOS customer"}</span><span className="block text-xs text-muted-foreground">Verified booking</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
