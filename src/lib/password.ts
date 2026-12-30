/**
 * Password strength rules — shared by the register form (live feedback)
 * and the BetterAuth server hook (enforcement), so client and server
 * can never disagree.
 */

export interface PasswordRule {
  id: "length" | "uppercase" | "lowercase" | "number";
  label: string;
  test: (password: string) => boolean;
}

export const PASSWORD_RULES: PasswordRule[] = [
  { id: "length", label: "At least 8 characters", test: (p) => p.length >= 8 },
  { id: "uppercase", label: "One uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { id: "lowercase", label: "One lowercase letter", test: (p) => /[a-z]/.test(p) },
  { id: "number", label: "One number", test: (p) => /\d/.test(p) },
];

export const PASSWORD_ERROR =
  "Password must be at least 8 characters and include an uppercase letter, a lowercase letter and a number.";

/** True when the password satisfies every rule. */
export function validatePassword(password: string): boolean {
  return PASSWORD_RULES.every((rule) => rule.test(password));
}

/** How many rules pass (0–4) — drives the strength meter. */
export function passwordStrength(password: string): number {
  return PASSWORD_RULES.filter((rule) => rule.test(password)).length;
}

/** Human label for the strength meter. */
export function strengthLabel(score: number): string {
  if (score <= 1) return "Weak";
  if (score === 2) return "Fair";
  if (score === 3) return "Good";
  return "Strong";
}
