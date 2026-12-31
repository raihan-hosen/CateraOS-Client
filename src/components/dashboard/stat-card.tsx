import type { ReactNode } from "react";

export interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  className?: string;
  trend?: { direction: "up" | "down"; percentage: number };
}

export function StatCard({ title, value, subtitle, icon, className = "", trend }: StatCardProps) {
  return (
    <div className={`rounded-xl border border-border bg-card p-5 shadow-sm ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-1 font-heading text-2xl font-semibold text-foreground">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        {icon && <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden="true">{icon}</div>}
      </div>
      {trend && <p className="mt-2 text-xs font-medium text-olive">{trend.direction === "up" ? "▲" : "▼"} {Math.abs(trend.percentage)}%</p>}
    </div>
  );
}
