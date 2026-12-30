/**
 * Helpers for the "return to where you came from" redirect after
 * login/register.
 */

/**
 * Sanitises a callback URL so it can only be a same-origin path.
 * Accepts "/services", rejects "https://evil.com" and "//evil.com".
 */
export function safeCallbackPath(
  raw: string | null | undefined,
  fallback = "/dashboard"
): string {
  if (!raw) return fallback;
  if (!raw.startsWith("/") || raw.startsWith("//")) return fallback;
  // Never bounce back to the auth pages themselves.
  if (raw === "/login" || raw === "/register") return fallback;
  return raw;
}
