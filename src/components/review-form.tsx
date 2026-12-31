"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { apiJson } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function ReviewForm({ bookingId, onClose, onSubmit }: { bookingId: string; onClose: () => void; onSubmit?: (rating: number, comment: string) => void | Promise<void> }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!comment.trim()) return setError("Please write a short comment.");
    setBusy(true); setError("");
    try {
      await apiJson(`/api/profile/bookings/${bookingId}/review`, { method: "POST", body: JSON.stringify({ rating, comment }) });
      toast.success("Review submitted. Thank you!");
      await onSubmit?.(rating, comment);
      onClose();
    } catch (e: any) { setError(e?.data?.message || "Could not submit review"); }
    finally { setBusy(false); }
  }
  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-sm" aria-label="Write a review">
      <h2 className="font-heading text-lg font-semibold">Write a review</h2>
      <div className="mt-3 flex items-center gap-1" role="radiogroup" aria-label="Rating">
        {[1, 2, 3, 4, 5].map(r => <button key={r} type="button" role="radio" aria-checked={rating === r} aria-label={`${r} star${r > 1 ? "s" : ""}`} onClick={() => setRating(r)} className="rounded-full p-1 hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary/40"><Star className={`h-6 w-6 ${r <= rating ? "fill-primary text-primary" : "text-muted-foreground"}`} /></button>)}
        <span className="ml-2 text-sm font-medium">{rating}/5</span>
      </div>
      <label className="mt-4 block text-sm font-medium" htmlFor="review-comment">Your comment</label>
      <Textarea id="review-comment" className="mt-1" rows={3} value={comment} onChange={e => setComment(e.target.value)} placeholder="How was the food and service?" />
      {error && <p className="mt-2 text-sm text-destructive" role="alert">{error}</p>}
      <div className="mt-4 flex gap-2"><Button className="rounded-full" onClick={submit} disabled={busy}>{busy ? "Submitting…" : "Submit review"}</Button><Button variant="outline" className="rounded-full" onClick={onClose}>Cancel</Button></div>
    </section>
  );
}
