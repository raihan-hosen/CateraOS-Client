import "server-only";

import { MongoClient } from "mongodb";
import { APIError, betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { PASSWORD_ERROR, validatePassword } from "@/lib/password";

/*
 * BetterAuth server configuration (CateraOS client repo).
 *
 * - Database: MongoDB via the official driver (same database the
 *   Express server reads `user` role/active status from).
 * - Sessions: email/password + Google sign-in.
 * - JWT plugin: signs access tokens and exposes GET /api/auth/jwks
 *   so the Express API can verify tokens with our public keys.
 *
 * Secrets live only in env files — never NEXT_PUBLIC_ (that would
 * expose them to the browser).
 */

const {
  MONGODB_URI = "",
  BETTER_AUTH_SECRET = "",
  BETTER_AUTH_URL = "",
  GOOGLE_CLIENT_ID = "",
  GOOGLE_CLIENT_SECRET = "",
} = process.env;

const missing = [
  "MONGODB_URI",
  "BETTER_AUTH_SECRET",
  "BETTER_AUTH_URL",
  "GOOGLE_CLIENT_ID",
  "GOOGLE_CLIENT_SECRET",
].filter((key) => !process.env[key]);

if (missing.length > 0) {
  throw new Error(
    `Missing required env vars: ${missing.join(", ")}. ` +
      `Copy .env.example to .env.local and fill in the values.`
  );
}

// The URI is not opened until the first query, so importing this file
// during `next build` is safe.
const mongoClient = new MongoClient(MONGODB_URI);
// Include the database name in MONGODB_URI (e.g. .../cateraos) so both
// apps share the same `user` collection.
const db = mongoClient.db();

export const auth = betterAuth({
  secret: BETTER_AUTH_SECRET,
  baseURL: BETTER_AUTH_URL,
  appName: "CateraOS",

  // MongoDB adapter. `transaction: false` because standalone MongoDB
  // servers (local dev) don't support multi-document transactions —
  // it also works fine on Atlas.
  database: mongodbAdapter(db, { transaction: false }),

  // Email & password sign-in / sign-up (enabled defaults to false).
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },

  // Google sign-in. The callback lives at
  // {BETTER_AUTH_URL}/api/auth/callback/google — register that exact
  // URL as the "Authorised redirect URI" in Google Cloud Console.
  socialProviders: {
    google: {
      clientId: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET,
    },
  },

  // Extra fields stored on the `user` record alongside the built-in
  // ones (id, name, email, emailVerified, image, createdAt, updatedAt).
  // `image` is a BetterAuth core field — Google sign-in fills it with
  // the profile picture, so it does not belong here.
  user: {
    additionalFields: {
      // Only an admin can change this later — clients can never send it.
      role: {
        type: "string",
        defaultValue: "customer",
        input: false,
      },
      isActive: {
        type: "boolean",
        defaultValue: true,
        input: false,
      },
      phone: {
        type: "string",
        required: false,
      },
    },
  },

  // Server-side validation that the forms can't skip: reject weak
  // passwords before the user is created or changed.
  hooks: {
    before: async (ctx) => {
      // The runtime hook context carries `method`, `path` and `body`;
      // BetterAuth's declared type for `before` omits them, so narrow it.
      const { method, path } = ctx as typeof ctx & {
        method?: string;
        path?: string;
      };
      if (method !== "POST") return;
      if (path !== "/sign-up/email" && path !== "/update-user") return;
      const body = ctx.body as { password?: unknown } | undefined;
      if (typeof body?.password !== "string") return;
      if (!validatePassword(body.password)) {
        throw APIError.from("BAD_REQUEST", {
          message: PASSWORD_ERROR,
          code: "WEAK_PASSWORD",
        });
      }
    },
  },

  plugins: [
    // Signs JWTs and serves GET /api/auth/jwks (public verification keys).
    jwt({
      // Every access token carries the claims the Express API needs.
      jwt: {
        definePayload: (session) => ({
          id: session.user.id,
          email: session.user.email,
          role: session.user.role,
        }),
      },
    }),
  ],
});
