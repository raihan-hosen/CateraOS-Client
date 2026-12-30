"use client";

import { Check, Circle } from "lucide-react";
import { cn } from "cn";
import {
  PASSWORD_RULES,
  passwordStrength,
  strengthLabel,
} from "@/lib/password";

/**
 * Live password feedback for the register form: a 4-segment strength
 * bar plus the checklist of rules (same rules the server enforces).
 */
export function PasswordStrength({ password }: { password: string }) {
  const score = passwordStrength(password);
  const showBar = password.length > 0;

  return (
    <div className="flex flex-col gap-2">
      {showBar ? (
        <div className="flex flex-col gap-1">
          <div className="flex gap-1.5" aria-hidden="true">
            {[1, 2, 3, 4].map((segment) => (
              <span
                key={segment}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  segment <= score
                    ? score <= 1
                      ? "bg-destructive"
                      : score === 4
                        ? "bg-olive"
                        : "bg-primary"
                    : "bg-muted"
                )}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Password strength:{" "}
            <span
              className={cn(
                "font-medium",
                score <= 1
                  ? "text-destructive"
                  : score === 4
                    ? "text-olive"
                    : "text-primary"
              )}
            >
              {strengthLabel(score)}
            </span>
          </p>
        </div>
      ) : null}

      <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        {PASSWORD_RULES.map((rule) => {
          const passed = rule.test(password);
          return (
            <li
              key={rule.id}
              className={cn(
                "flex items-center gap-1.5 text-xs",
                passed ? "text-olive" : "text-muted-foreground"
              )}
            >
              {passed ? (
                <Check className="size-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Circle
                  className="size-3.5 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
              {rule.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
