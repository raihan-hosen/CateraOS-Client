// Simple API client that attaches the BetterAuth JWT to every request.
// Uses NEXT_PUBLIC_API_URL from env. No hooks – completely safe to import
// from Server Components; callers pass their own Bearer token if needed.
export function fetchApi(
  path: string,
  init: RequestInit = {}
): Promise<Response> {
  const base = (typeof window !== "undefined"
    ? (window as any).ENV?.NEXT_PUBLIC_API_URL
    : null) || "";
  const url = `${base.replace(/\/+$/, "")}/${path.startsWith("/") ? path.slice(1) : path}`;
  const token = typeof window !== "undefined" ? localStorage.getItem("better-auth.session.token") : null;
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(url, { ...init, headers, credentials: "include" });
}
