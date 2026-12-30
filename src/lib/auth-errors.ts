/**
 * Maps BetterAuth error codes to messages people can act on.
 * Used by the login and register forms.
 */

interface AuthErrorLike {
  code?: string;
  message?: string;
}

const MESSAGES: Record<string, string> = {
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL:
    "An account with this email already exists. Try logging in instead.",
  USER_ALREADY_EXISTS:
    "An account with this email already exists. Try logging in instead.",
  INVALID_EMAIL_OR_PASSWORD: "Incorrect email or password. Please try again.",
  INVALID_EMAIL: "Please enter a valid email address.",
  INVALID_PASSWORD: "Please enter your password.",
  WEAK_PASSWORD:
    "Password must be at least 8 characters and include an uppercase letter, a lowercase letter and a number.",
  EMAIL_PASSWORD_SIGN_UP_DISABLED:
    "Email sign-up is currently disabled. Continue with Google instead.",
};

/**
 * Returns a clear, human message for an auth error.
 * Falls back to the server message, then to `fallback`.
 */
export function formatAuthError(
  error: AuthErrorLike | null | undefined,
  fallback: string
): string {
  if (!error) return fallback;
  if (error.code && MESSAGES[error.code]) return MESSAGES[error.code];
  if (error.message) return error.message;
  return fallback;
}
