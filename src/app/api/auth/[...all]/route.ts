import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

/**
 * BetterAuth route handler — every auth endpoint lives under
 * /api/auth/* (sign-in, sign-up, session, Google OAuth, /jwks, ...).
 */
export const { GET, POST } = toNextJsHandler(auth.handler);
