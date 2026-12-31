"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { fetchApi } from "@/lib/api-client";
import { LoadingState } from "@/components/dashboard/page-state";

export function DashboardRedirect() {
  const router = useRouter();
  useEffect(() => {
    (async () => {
      try {
        const res = await fetchApi("/api/users/me");
        if (!res.ok) { router.replace("/login?callbackURL=%2Fdashboard"); return; }
        const data = await res.json().catch(() => null);
        const role = data?.data?.user?.role || "customer";
        router.replace(role === "admin" ? "/dashboard/admin" : role === "manager" ? "/dashboard/manager" : "/dashboard/customer");
      } catch { router.replace("/login"); }
    })();
  }, [router]);
  return <LoadingState label="Opening your dashboard" />;
}
