import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  ...props
}: {
  className?: string;
}) {
  return (
    <div
      className={cn(
        "animate-pulse bg-muted/25 rounded-md",
        className,
      )}
      {...props}
    />
  );
}