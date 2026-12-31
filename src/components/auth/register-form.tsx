"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { clearCachedToken } from "@/lib/api-client";
import { formatAuthError } from "@/lib/auth-errors";
import { PASSWORD_ERROR, validatePassword } from "@/lib/password";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthCard } from "./auth-card";
import { PasswordStrength } from "./password-strength";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface RegisterFormProps {
  callbackURL: string;
}

export function RegisterForm({ callbackURL }: RegisterFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [image, setImage] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    image?: string;
    form?: string;
  }>({});
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Client-side validation first — same rules the server enforces.
    const nextErrors: typeof errors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedImage = image.trim();

    if (!trimmedName) nextErrors.name = "Enter your name.";
    if (!trimmedEmail) nextErrors.email = "Enter your email address.";
    else if (!EMAIL_PATTERN.test(trimmedEmail))
      nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Choose a password.";
    else if (!validatePassword(password))
      nextErrors.password = PASSWORD_ERROR;
    if (trimmedImage && !/^https?:\/\//i.test(trimmedImage))
      nextErrors.image = "Enter a full image URL starting with https://";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setPending(true);
    setErrors({});

    const { error } = await authClient.signUp.email({
      name: trimmedName,
      email: trimmedEmail,
      password,
      ...(trimmedImage ? { image: trimmedImage } : {}),
    });

    if (error) {
      setPending(false);
      setErrors({
        form: formatAuthError(
          error,
          "Could not create your account. Please try again."
        ),
      });
      return;
    }

    // Account created and signed in — go back to where the user came from.
    router.push(callbackURL);
    router.refresh();
  }

  return (
    <AuthCard
      title="Create your account"
      description="Compare verified catering packages across Bangladesh and book your event."
      callbackURL={callbackURL}
      altPrompt="Already have an account?"
      altLinkText="Log in"
      altHref={`/login${
        callbackURL !== "/dashboard" ? `?callbackURL=${encodeURIComponent(callbackURL)}` : ""
      }`}
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-medium">
            Full name
          </label>
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="h-11"
          />
          {errors.name ? (
            <p id="name-error" role="alert" className="text-sm text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="h-11"
          />
          {errors.email ? (
            <p id="email-error" role="alert" className="text-sm text-destructive">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : "password-rules"}
              className="h-11 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password ? (
            <p
              id="password-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {errors.password}
            </p>
          ) : null}
          <div id="password-rules">
            <PasswordStrength password={password} />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="image" className="text-sm font-medium">
            Profile image URL{" "}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <Input
            id="image"
            name="image"
            type="url"
            autoComplete="url"
            placeholder="https://…/your-photo.jpg"
            value={image}
            onChange={(event) => setImage(event.target.value)}
            aria-invalid={Boolean(errors.image)}
            aria-describedby={errors.image ? "image-error" : undefined}
            className="h-11"
          />
          {errors.image ? (
            <p id="image-error" role="alert" className="text-sm text-destructive">
              {errors.image}
            </p>
          ) : null}
        </div>

        {errors.form ? (
          <div
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
          >
            {errors.form}
          </div>
        ) : null}

        <Button type="submit" disabled={pending} className="h-11 w-full">
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Creating account…
            </>
          ) : (
            "Create account"
          )}
        </Button>
      </form>
    </AuthCard>
  );
}
