const COLORS: Record<string, string> = {
  Pending: "bg-muted text-muted-foreground border-border",
  Confirmed: "bg-primary/10 text-primary border-primary/25",
  Preparation: "bg-chart-4/15 text-chart-4 border-chart-4/30",
  "In Progress": "bg-secondary/10 text-olive border-olive/30",
  Completed: "bg-olive text-white border-olive",
  Paid: "bg-olive text-white border-olive",
  Cancelled: "bg-destructive/10 text-destructive border-destructive/30",
  Rejected: "bg-destructive/10 text-destructive border-destructive/30",
  Refunded: "bg-muted text-foreground border-border",
  Failed: "bg-destructive/10 text-destructive border-destructive/30",
  Available: "bg-olive/10 text-olive border-olive/30",
  Unavailable: "bg-muted text-muted-foreground border-border",
  Open: "bg-primary/10 text-primary border-primary/25",
  Resolved: "bg-olive/10 text-olive border-olive/30",
  Upcoming: "bg-primary/10 text-primary border-primary/25",
  Ongoing: "bg-secondary/10 text-olive border-olive/30",
};

export function StatusBadge({ status, className = "" }: { status: string; className?: string; size?: "sm" | "md" | "lg"; asChild?: boolean }) {
  return <span className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${COLORS[status] || COLORS.Pending} ${className}`}>{status}</span>;
}
