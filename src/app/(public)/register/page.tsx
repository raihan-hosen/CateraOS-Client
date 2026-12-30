import { Suspense } from "react";
import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";
import { AuthCardSkeleton } from "@/components/auth/auth-skeleton";
import { safeCallbackPath } from "@/lib/navigation";

export const metadata: Metadata = { title: "Register" };

interface RegisterPageProps {
  searchParams: Promise<{ callbackURL?: string }>;
}

export default function RegisterPage({ searchParams }: RegisterPageProps) {
  // `searchParams` is request-bound: read it below a Suspense boundary so
  // the page shell still prerenders (Next.js 16 instant navigations).
  return (
    <Suspense fallback={<AuthCardSkeleton />}>
      <RegisterContent searchParams={searchParams} />
    </Suspense>
  );
}

async function RegisterContent({ searchParams }: RegisterPageProps) {
  const { callbackURL } = await searchParams;
  return <RegisterForm callbackURL={safeCallbackPath(callbackURL)} />;
}
