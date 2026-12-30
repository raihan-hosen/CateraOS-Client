import { cn } from "cn";

/**
 * CateraOS logo mark: a burnt-orange badge with a white serving cloche
 * (the domed food cover used in catering). Drawn as SVG so it stays
 * crisp at any size and uses only brand palette utilities.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={cn("size-9 shrink-0 sm:size-10", className)}
    >
      {/* Badge */}
      <circle cx="20" cy="20" r="20" className="fill-burnt-orange" />
      {/* Cloche dome */}
      <path
        d="M10.5 25.6a9.5 9.5 0 0 1 19 0Z"
        className="fill-white"
      />
      {/* Serving bar */}
      <rect
        x="8.5"
        y="25.5"
        width="23"
        height="3.1"
        rx="1.55"
        className="fill-white"
      />
      {/* Knob */}
      <circle cx="20" cy="14.3" r="1.9" className="fill-white" />
    </svg>
  );
}

/**
 * Full brand lockup — badge + Playfair wordmark. Meant to sit on the
 * dark navbar, so the wordmark is white with the burnt-orange "OS".
 */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-heading text-xl font-semibold tracking-tight text-white sm:text-[22px]">
        Catera<span className="text-burnt-orange">OS</span>
      </span>
    </span>
  );
}
