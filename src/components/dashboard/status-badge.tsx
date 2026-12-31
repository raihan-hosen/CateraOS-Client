import { ReactNode } from "react";

export type StatusBadgeColor = "default" | "primary" | "secondary" | "tertiary" | "success" | "destructive" | "warning";

const statusColors: Record<string, StatusBadgeColor> = {
  Pending: "default",
  Confirmed: "primary",
  Preparation: "secondary",
  "In Progress": "tertiary",
  Completed: "success",
  Cancelled: "destructive",
  Rejected: "destructive",
};

export interface StatusBadgeProps {
  status: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export const StatusBadge = ({ status, className, size = "md", asChild = false }: StatusBadgeProps) => {
  const color = statusColors[status] || "default";

  if (asChild) {
    const Component = status as React.ComponentType<React.HTMLAttributes<HTMLSpanElement>>;
    return <Component className={className} />;
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${color}-foreground ${color}-bg ${className}`}
    >
      {status}
    </span>
  );
};