const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

let cachedToken: { token: string; expiresAt: number } | null = null;

export function clearCachedToken() {
  cachedToken = null;
}

async function getJwtToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt > now + 30_000) return cachedToken.token;
  try {
    const res = await fetch("/api/auth/token", { credentials: "include" });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    const token = data?.token;
    if (typeof token !== "string") return null;
    let expiresAt = now + 5 * 60_000;
    try {
      const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
      if (payload.exp) expiresAt = payload.exp * 1000;
    } catch { /* keep default */ }
    cachedToken = { token, expiresAt };
    return token;
  } catch {
    return null;
  }
}

/** Fetch the Express API with the BetterAuth JWT attached. */
export async function fetchApi(path: string, init: RequestInit = {}): Promise<Response> {
  const url = `${API_BASE.replace(/\/+$/, "")}/${path.startsWith("/") ? path.slice(1) : path}`;
  const headers = new Headers(init.headers);
  headers.set("Content-Type", headers.get("Content-Type") || "application/json");
  const token = await getJwtToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(url, { ...init, headers, credentials: "include" });
}

export async function apiJson<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetchApi(path, init);
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw Object.assign(new Error(data.message || `Request failed (${res.status})`), { data, status: res.status });
  }
  return data as T;
}
