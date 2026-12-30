"use client";

import { Toaster } from "@/components/ui/sonner";

/**
 * App-wide toast provider, mounted once in the root layout.
 * Trigger toasts from anywhere with:
 *
 *   import { toast } from "sonner";
 *   toast.success("Booking confirmed");
 */
export function ToastProvider() {
  return <Toaster theme="light" position="top-right" closeButton richColors />;
}
