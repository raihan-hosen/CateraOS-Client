"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { formatAuthError } from "@/lib/auth-errors";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/icons/social-icons";

interface GoogleButtonProps {
  /** Same-origin path to return to after Google signs the user in. */
  callbackURL: string;
}

/**
 * "Continue with Google" button. On success BetterAuth redirects the
 * browser to Google and back to {BETTER_AUTH_URL}/api/auth/callback/google.
 */
export function GoogleButton({ callbackURL }: GoogleButtonProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGoogle() {
    setPending(true);
    setError(null);
    const { error: signInError } = await authClient.signIn.social({
      provider: "google",
      callbackURL,
    });
    // On success the browser navigates away to Google.
    if (signInError) {
      setPending(false);
      setError(
        formatAuthError(
          signInError,
          "Could not continue with Google right now. Please try again."
        )
      );
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Button
        type="button"
        variant="outline"
        onClick={handleGoogle}
        disabled={pending}
        className="h-11 w-full"
      >
        {pending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <GoogleIcon className="size-4" />
        )}
        {pending ? "Redirecting to Google…" : "Continue with Google"}
      </Button>
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
