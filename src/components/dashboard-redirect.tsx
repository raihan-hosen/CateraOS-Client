"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { fetchApi, clearCachedToken } from "@/lib/api-client";
import { LoadingState } from "@/components/dashboard/page-state";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function DashboardRedirect() {
  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetchApi("/api/users/me");
        if (cancelled) return;
        if (res.status === 401 || res.status === 403) {
          const data = await res.json().catch(() => null);
          clearCachedToken();
          try { window.localStorage.removeItem("cateraos_role"); } catch {}
          await authClient.signOut().catch(() => {});
          setError(data?.message || "Your session could not be verified. Please log in again.");
          return;
        }
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          setError(data?.message || "Could not connect to the server. Please try again.");
          return;
        }
        const data = await res.json().catch(() => null);
        const role = data?.data?.user?.role || "customer";
        router.replace(role === "admin" ? "/dashboard/admin" : role === "manager" ? "/dashboard/manager" : "/dashboard/customer");
      } catch {
        if (!cancelled) setError("Could not connect to the server. Please check your connection and try again.");
      }
    })();
    return () => { cancelled = true; };
  }, [router]);

  if (error) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-sm text-muted-foreground">{error}</p>
        <div className="flex gap-2">
          <Button className="rounded-full" onClick={() => window.location.reload()}>Retry</Button>
          <Button variant="outline" className="rounded-full" onClick={async () => { clearCachedToken(); await authClient.signOut().catch(() => {}); window.location.href = "/login"; }}>Log in again</Button>
        </div>
      </div>
    );
  }

  return <LoadingState label="Opening your dashboard" />;
}
