"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { fetchApi } from "@/lib/api-client";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";

export default function Page() {
  const [state, setState] = useState<"processing" | "success" | "fail" | "cancel">("processing");
  const [txn, setTxn] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tx = params.get("transaction_id") || params.get("tran_id") || "";
    const hint = params.get("status") || "";
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    async function poll(attempt = 0) {
      try {
        if (!tx) { if (!cancelled) { setState(hint === "cancel" ? "cancel" : "fail"); } return; }
        const res = await fetchApi(`/api/payments/status/${tx}`);
        const data = await res.json().catch(() => null);
        if (!res.ok) throw new Error(data?.message || "Could not verify payment");
        if (cancelled) return;
        setTxn(data.transaction);
        const s = data.transaction.status;
        if (s === "Paid") return setState("success");
        if (s === "Failed" || s === "Refunded") return setState(s === "Refunded" ? "fail" : "fail");
        if (attempt < 12) timer = setTimeout(() => poll(attempt + 1), 2500);
        else setState(hint === "cancel" ? "cancel" : "processing");
      } catch (e: any) {
        if (!cancelled) { setError(e.message || "Could not verify payment"); setState("fail"); }
      }
    }
    poll();
    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  const headline = state === "success" ? "Payment successful" : state === "cancel" ? "Payment cancelled" : state === "fail" ? "Payment failed" : "Verifying payment…";
  const text = state === "success" ? "The server verified this payment with SSLCommerz. Your booking is now Paid." : state === "cancel" ? "No money was taken. You can retry payment from the booking when it is Completed." : state === "fail" ? "The payment did not complete. You can retry from your booking details." : "Please wait while we ask the server for the real payment status.";

  return (
    <main className="bg-background py-16"><Container className="max-w-2xl">
      <div className="rounded-xl border border-border bg-card p-8 text-center shadow-sm" aria-live="polite">
        {state === "processing" ? <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" aria-hidden /> : state === "success" ? <CheckCircle2 className="mx-auto h-12 w-12 text-olive" aria-hidden /> : <XCircle className="mx-auto h-12 w-12 text-destructive" aria-hidden />}
        <h1 className="mt-4 font-heading text-3xl font-semibold">{headline}</h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">{error || text}</p>
        {txn && <dl className="mx-auto mt-6 grid max-w-md gap-2 rounded-lg bg-muted/50 p-4 text-left text-sm"><div className="flex justify-between"><dt className="text-muted-foreground">Transaction</dt><dd className="font-medium">{txn.transactionId}</dd></div><div className="flex justify-between"><dt className="text-muted-foreground">Amount</dt><dd className="font-medium">৳{Number(txn.amount || 0).toLocaleString()} {txn.currency || "BDT"}</dd></div><div className="flex justify-between"><dt className="text-muted-foreground">Status</dt><dd><StatusBadge status={txn.status} /></dd></div></dl>}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button className="rounded-full" asChild><Link href="/dashboard/customer/bookings">Go to my bookings</Link></Button>
          <Button variant="outline" className="rounded-full" asChild><Link href="/">Home</Link></Button>
        </div>
      </div>
    </Container></main>
  );
}
