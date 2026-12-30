import { createAuthClient } from "better-auth/react";

/**
 * BetterAuth browser client.
 *
 * Talks to the auth route handler mounted at /api/auth (same origin,
 * so no CORS and no NEXT_PUBLIC_ env vars needed).
 *
 *   const { data } = await authClient.getSession();
 *   await authClient.signUp.email({ name, email, password });
 *   await authClient.signIn.email({ email, password });
 *   await authClient.signIn.social({ provider: "google" });
 *   await authClient.signOut();
 */
export const authClient = createAuthClient();
