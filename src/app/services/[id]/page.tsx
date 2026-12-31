"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { EmptyState, ErrorState, LoadingState, taka } from "@/components/dashboard/page-state";
import { Button } from "@/components/ui/button";

export default function Page() {
  const [id, setId] = useState("");
  useEffect(() => { setId(window.location.pathname.split("/").filter(Boolean).pop() || ""); }, []);
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const res = await fetch(`${base}/api/packages/${id}`);
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.message || "Package not found");
        setData(json);
      } catch (e: any) { setError(e.message || "Could not load package"); }
      finally { setLoading(false); }
    })();
  }, [id]);

  if (loading) return <main className="py-16"><Container><LoadingState /></Container></main>;
  if (error || !data?.package) return <main className="py-16"><Container><ErrorState message={error || "Package not found"} /></Container></main>;
  const p = data.package;
  const cats = Array.isArray(p.menuItems) && p.menuItems[0]?.items ? p.menuItems : [{ category: "Menu", items: p.menuItems || [] }];

  return (
    <main className="bg-background py-12"><Container>
      <SectionHeading title={p.name} description={p.description} />
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          {p.image && <img src={p.image} alt={p.name} className="h-64 w-full rounded-xl object-cover" />}
          <section className="rounded-xl border border-border bg-card p-5"><h2 className="font-heading text-xl font-semibold">Menu</h2><div className="mt-4 grid gap-5 sm:grid-cols-2">{cats.map((cat: any) => <div key={cat.category}><h3 className="text-sm font-semibold text-primary">{cat.category}</h3><ul className="mt-2 space-y-2 text-sm">{(cat.items || []).map((i: any, ix: number) => <li key={ix}><span className="font-medium">{i.name}</span>{i.description && <span className="block text-muted-foreground">{i.description}</span>}</li>)}</ul></div>)}</div></section>
          <section className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-heading text-xl font-semibold">Reviews</h2>
            <p className="mt-2 flex items-center gap-2 text-sm"><Star className="h-4 w-4 fill-primary text-primary" /> {Number(data.averageRating || 0).toFixed(1)} average · {data.reviewCount || 0} review{(data.reviewCount || 0) === 1 ? "" : "s"}</p>
            <div className="mt-4 space-y-3">{(data.reviews || []).length ? data.reviews.map((r: any) => <article key={String(r._id || r.id)} className="rounded-lg bg-muted/50 p-4 text-sm"><p className="flex items-center gap-1 font-medium">{r.customerName || "Customer"} <span className="ml-2 inline-flex">{Array.from({ length: r.rating || 0 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />)}</span></p><p className="mt-1 text-muted-foreground">{r.comment}</p></article>) : <EmptyState title="No reviews yet" text="Completed bookings can leave the first review." />}</div>
          </section>
        </div>
        <aside className="h-fit rounded-xl border border-border bg-card p-5 shadow-sm lg:sticky lg:top-6">
          <div className="flex items-center justify-between"><StatusBadge status={p.availability === false ? "Unavailable" : "Available"} /><span className="text-sm text-muted-foreground">{p.category}</span></div>
          <p className="mt-4 font-heading text-3xl font-semibold">{taka(p.pricePerPerson)}<span className="text-base font-normal text-muted-foreground"> / person</span></p>
          <p className="mt-1 text-sm text-muted-foreground">Minimum {p.minimumGuests || 1} guests</p>
          <Button className="mt-5 w-full rounded-full" disabled={p.availability === false} onClick={() => { if (!session) router.push(`/login?callbackUrl=${encodeURIComponent(`/dashboard/customer/packages?package=${id}`)}`); else router.push(`/dashboard/customer/packages?package=${id}`); }}>Book This Package</Button>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">Fixed price per person. The server calculates the final total when you submit the booking form.</p>
        </aside>
      </div>
    </Container></main>
  );
}
