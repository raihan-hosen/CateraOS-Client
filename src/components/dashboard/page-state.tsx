import { AlertCircle, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";

export const taka = (n: any) => `৳${Number(n || 0).toLocaleString("en-IN")}`;
export const fmtDate = (d: any) => d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";

export function LoadingState({ label = "Loading…" }: { label?: string }) {
  return <div className="grid gap-3" aria-busy="true">{[1, 2, 3].map(i => <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />)}<span className="sr-only">{label}</span></div>;
}
export function EmptyState({ title = "Nothing here yet", text }: { title?: string; text?: string }) {
  return <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center"><Inbox className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden /><h3 className="mt-3 font-heading text-lg font-semibold">{title}</h3>{text && <p className="mt-1 text-sm text-muted-foreground">{text}</p>}</div>;
}
export function ErrorState({ message, retry }: { message: string; retry?: () => void }) {
  return <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center" role="alert"><AlertCircle className="mx-auto h-8 w-8 text-destructive" aria-hidden /><p className="mt-2 text-sm font-medium">{message}</p>{retry && <Button variant="outline" className="mt-3 rounded-full" onClick={retry}>Try again</Button>}</div>;
}
