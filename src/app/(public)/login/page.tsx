import { Suspense } from "react";
import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { AuthCardSkeleton } from "@/components/auth/auth-skeleton";
import { safeCallbackPath } from "@/lib/navigation";

export const metadata: Metadata = { title: "Login" };

interface LoginPageProps {
  searchParams: Promise<{ callbackURL?: string }>;
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  // `searchParams` is request-bound: read it below a Suspense boundary so
  // the page shell still prerenders (Next.js 16 instant navigations).
  return (
    <Suspense fallback={<AuthCardSkeleton />}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const { callbackURL } = await searchParams;
  return <LoginForm callbackURL={safeCallbackPath(callbackURL)} />;
}
