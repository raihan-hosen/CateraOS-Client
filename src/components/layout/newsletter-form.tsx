"use client";

import { useState } from "react";
import { toast } from "sonner";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Newsletter signup — UI only. On submit it validates the email and
 * shows a toast; nothing is sent to a server yet.
 */
export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();

    if (!value) {
      toast.error("Please enter your email address");
      return;
    }
    if (!EMAIL_PATTERN.test(value)) {
      toast.error("That email address doesn't look right");
      return;
    }

    toast.success("You're on the list!", {
      description: "Seasonal menu updates and festive offers are on the way.",
    });
    setEmail("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn("flex flex-col gap-2 sm:flex-row", className)}
    >
      <Input
        type="email"
        name="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
        aria-label="Email address"
        className="h-10 border-white/20 bg-white/10 text-white placeholder:text-white/50 focus-visible:border-primary focus-visible:ring-primary/40"
      />
      <Button type="submit" className="h-10 shrink-0 px-5">
        Subscribe
      </Button>
    </form>
  );
}
