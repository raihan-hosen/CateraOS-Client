import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { GoogleButton } from "./google-button";

interface AuthCardProps {
  title: string;
  description: string;
  /** Path to return to after a successful login/register. */
  callbackURL: string;
  /** "Don't have an account?" style line under the form. */
  altPrompt: string;
  altLinkText: string;
  altHref: string;
  children: React.ReactNode;
}

/**
 * Shared shell for the Login and Register pages: centred white card,
 * Playfair heading, Google button, divider, then the page's own form.
 */
export function AuthCard({
  title,
  description,
  callbackURL,
  altPrompt,
  altLinkText,
  altHref,
  children,
}: AuthCardProps) {
  return (
    <Container className="flex justify-center py-12 sm:py-20">
      <Card className="w-full max-w-md gap-5">
        <CardHeader className="text-center">
          <CardTitle className="font-heading text-2xl sm:text-3xl">
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <GoogleButton callbackURL={callbackURL} />

          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs uppercase tracking-wide text-muted-foreground">
              or with email
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>

          {children}
        </CardContent>

        <CardFooter className="justify-center gap-1.5 text-sm text-muted-foreground">
          {altPrompt}
          <Link
            href={altHref}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {altLinkText}
          </Link>
        </CardFooter>
      </Card>
    </Container>
  );
}
