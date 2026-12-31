"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { taka } from "@/components/dashboard/page-state";

export function BookingRequestForm({ packageId, packageName, pricePerPerson = 0, minimumGuests = 1, onClose }: { packageId: string; packageName?: string; pricePerPerson?: number; minimumGuests?: number; onClose: () => void }) {
  const [form, setForm] = useState({ eventType: "", eventDate: "", location: "", guests: "", specialRequests: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const guests = parseInt(form.guests) || 0;
  const estimate = useMemo(() => guests > 0 && pricePerPerson ? guests * pricePerPerson : 0, [guests, pricePerPerson]);
  const set = (k: string, v: string) => { setForm({ ...form, [k]: v }); setErrors(e => ({ ...e, [k]: "" })); };

  function validate() {
    const e: Record<string, string> = {};
    if (!form.eventType.trim()) e.eventType = "Event type is required";
    if (!form.eventDate) e.eventDate = "Event date is required";
    if (!form.location.trim()) e.location = "Location is required";
    if (!guests || guests < minimumGuests) e.guests = `Minimum ${minimumGuests} guests`;
    setErrors(e); return !Object.keys(e).length;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault(); if (!validate()) return;
    setSubmitting(true);
    try {
      const data = await apiJson("/api/bookings", { method: "POST", body: JSON.stringify({ packageId, eventType: form.eventType, eventDate: form.eventDate, location: form.location, guests, specialRequests: form.specialRequests }) });
      toast.success(`Booking created as Pending. Server total: ${taka(data.booking?.totalAmount)}`);
      onClose();
    } catch (err: any) {
      const list = err?.data?.errors;
      if (Array.isArray(list)) setErrors(Object.fromEntries(list.map((x: any) => [x.field, x.message])));
      toast.error(err?.data?.message || "Could not create booking");
    } finally { setSubmitting(false); }
  }

  const field = (label: string, name: keyof typeof form, node: React.ReactNode, hint?: string) => (
    <div><label htmlFor={`bk-${name}`} className="mb-1 block text-sm font-medium">{label}</label>{node}{errors[name] ? <p className="mt-1 text-sm text-destructive" role="alert">{errors[name]}</p> : hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}</div>
  );
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      {packageName && <p className="text-sm text-muted-foreground">Booking <strong className="text-foreground">{packageName}</strong></p>}
      {field("Event type", "eventType", <Input id="bk-eventType" name="eventType" value={form.eventType} onChange={e => set("eventType", e.target.value)} placeholder="Wedding, Corporate, Birthday…" autoComplete="off" />)}
      {field("Event date", "eventDate", <Input id="bk-eventDate" type="date" name="eventDate" value={form.eventDate} onChange={e => set("eventDate", e.target.value)} />)}
      {field("Location", "location", <Input id="bk-location" name="location" value={form.location} onChange={e => set("location", e.target.value)} placeholder="Venue / area, city" />)}
      {field("Guests", "guests", <Input id="bk-guests" type="number" min={minimumGuests} name="guests" value={form.guests} onChange={e => set("guests", e.target.value)} />, `Minimum ${minimumGuests} guests`)}
      {field("Special requests (optional)", "specialRequests", <Textarea id="bk-specialRequests" rows={4} className="min-h-24 resize-y" name="specialRequests" value={form.specialRequests} onChange={e => set("specialRequests", e.target.value)} placeholder="e.g. Vegetarian options, stage timing, dietary needs…" />)}
      <div className="rounded-lg bg-muted/60 px-4 py-3 text-sm" aria-live="polite">
        <span className="text-muted-foreground">Estimated total (display only): </span>
        <strong>{estimate ? taka(estimate) : "—"}</strong>
        <span className="block text-xs text-muted-foreground">The server calculates the final total from the stored price per person after you submit.</span>
      </div>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" className="rounded-full" onClick={onClose}>Cancel</Button>
        <Button type="submit" className="rounded-full" disabled={submitting}>{submitting ? "Submitting…" : "Request booking"}</Button>
      </div>
    </form>
  );
}
