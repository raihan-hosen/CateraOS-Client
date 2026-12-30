"use client";

import { authClient } from "@/lib/auth-client";

/**
 * Shows who is signed in on the dashboard placeholder.
 * Reads the session the navbar already fetched (shared client cache).
 */
export function DashboardWelcome() {
  const { data: session } = authClient.useSession();

  if (!session?.user) return null;

  return (
    <p className="text-base text-muted-foreground">
      Signed in as{" "}
      <span className="font-medium text-foreground">
        {session.user.email}
      </span>
    </p>
  );
}
