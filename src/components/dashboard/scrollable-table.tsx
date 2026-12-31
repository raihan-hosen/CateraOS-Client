import type { ReactNode } from "react";

export function ScrollableTable({ className = "", children, height }: { className?: string; children: ReactNode; height?: string }) {
  return (
    <div className={`max-w-full overflow-auto rounded-xl border border-border bg-card shadow-sm ${className}`} style={height ? { maxHeight: height } : undefined} tabIndex={0} aria-label="Scrollable table">
      {children}
    </div>
  );
}
