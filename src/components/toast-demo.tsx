"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";

/** Small helper so the toast provider can be verified from the home page. */
export function ToastDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.success("Toasts are working", {
          description: "The CateraOS toast provider is mounted.",
        })
      }
    >
      Test toast
    </Button>
  );
}
