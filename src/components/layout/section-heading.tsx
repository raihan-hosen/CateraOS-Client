import { cn } from "cn";

interface SectionHeadingProps {
  /** Section title — rendered in Playfair Display */
  title: string;
  /** Optional supporting line — rendered in Outfit */
  description?: string;
  /** left = flush with content, center = centered (default) */
  align?: "left" | "center";
  className?: string;
  id?: string;
}

/**
 * Reusable section heading. Compose it inside a <Container>:
 *
 *   <Container>
 *     <SectionHeading title="Popular Categories" description="..." />
 *   </Container>
 */
export function SectionHeading({
  title,
  description,
  align = "center",
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <h2 id={id} className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
