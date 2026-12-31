import { ReactNode } from "react";

export interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  className?: string;
  trend?: { direction: "up" | "down"; percentage: number };
}

export const StatCard = ({
  title,
  value,
  subtitle,
  icon,
  className,
  trend,
}: StatCardProps) => {
  const trendClass = trend
    ? `
    ${trend.direction === "up" 
      ? "bg-primary-foreground/20 border-primary/20" 
      : "bg-destructive-foreground/20 border-destructive/20"}
    `
    : "";

  return (
    <div
      className={`
        bg-background border border-border rounded-lg p-6 ${trendClass} ${className}
        hover:shadow-lg hover:-translate-y-1 transition-all duration-300
      `}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold font-heading text-foreground">{value}</p>
        </div>
        {icon && <div className="mt-1">{icon}</div>}
      </div>
      {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
    </div>
  );
};