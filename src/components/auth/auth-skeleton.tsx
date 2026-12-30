import { Container } from "@/components/layout/container";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

/**
 * Loading shell for the login/register pages while their `searchParams`
 * stream in. Mirrors the auth card layout (same width, roughly the same
 * height) so nothing jumps when the real form arrives.
 */
export function AuthCardSkeleton() {
  return (
    <Container className="flex justify-center py-12 sm:py-20">
      <Card
        className="w-full max-w-md animate-pulse gap-5"
        aria-hidden="true"
        data-testid="auth-skeleton"
      >
        <CardHeader className="flex flex-col items-center gap-2.5">
          <div className="h-7 w-44 rounded-md bg-muted" />
          <div className="h-4 w-60 rounded-md bg-muted" />
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="h-11 w-full rounded-full bg-muted" />
          <div className="mx-auto h-4 w-28 rounded-md bg-muted" />
          <div className="h-11 w-full rounded-lg bg-muted" />
          <div className="h-11 w-full rounded-lg bg-muted" />
          <div className="h-11 w-full rounded-full bg-muted" />
        </CardContent>
      </Card>
    </Container>
  );
}
