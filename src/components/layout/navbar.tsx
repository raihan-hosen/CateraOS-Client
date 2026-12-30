"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X as CloseIcon } from "lucide-react";
import { cn } from "cn";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Container } from "./container";
import { UserMenu } from "./user-menu";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Catering Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const authLinks = [
  { href: "/login", label: "Login" },
  { href: "/register", label: "Register" },
];

function isActiveLink(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();

  // Close the mobile menu on every navigation (state adjusted during render,
  // per React's "adjusting state when a prop changes" pattern)
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  // Close the mobile menu on Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-heading text-xl font-semibold tracking-tight text-foreground"
        >
          Catera<span className="text-primary">OS</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => {
            const active = isActiveLink(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative text-sm font-medium transition-colors",
                  active
                    ? "text-primary"
                    : "text-foreground/70 hover:text-foreground"
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-0.5 w-full origin-left bg-primary transition-transform duration-200",
                    active ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          {isPending ? (
            // Keeps the header from jumping while the session loads.
            <div
              aria-hidden="true"
              className="h-9 w-9 animate-pulse rounded-full bg-muted md:w-36"
            />
          ) : session ? (
            <UserMenu user={session.user} />
          ) : (
            <div className="hidden items-center gap-1 md:flex">
              {authLinks.map((link) => (
                <Button
                  key={link.href}
                  variant={link.href === "/login" ? "ghost" : "default"}
                  asChild
                  className={link.href === "/login" ? "" : "px-4"}
                >
                  <Link
                    href={`${link.href}?callbackURL=${encodeURIComponent(pathname)}`}
                  >
                    {link.label}
                  </Link>
                </Button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted md:hidden"
          >
            {open ? (
              <CloseIcon className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "border-t border-border bg-background md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <Container className="flex flex-col gap-1 py-4">
          {navLinks.map((link) => {
            const active = isActiveLink(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-2 py-2.5 text-base font-medium transition-colors",
                  active
                    ? "bg-accent text-primary"
                    : "text-foreground/80 hover:bg-muted hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          {!isPending && !session ? (
            <div className="mt-3 flex gap-2 border-t border-border pt-4">
              <Button variant="outline" asChild className="flex-1">
                <Link
                  href={`/login?callbackURL=${encodeURIComponent(pathname)}`}
                  onClick={() => setOpen(false)}
                >
                  Login
                </Link>
              </Button>
              <Button asChild className="flex-1">
                <Link
                  href={`/register?callbackURL=${encodeURIComponent(pathname)}`}
                  onClick={() => setOpen(false)}
                >
                  Register
                </Link>
              </Button>
            </div>
          ) : null}
          {!isPending && session ? (
            <div className="mt-3 border-t border-border pt-4">
              <Button variant="outline" asChild className="w-full">
                <Link href="/dashboard" onClick={() => setOpen(false)}>
                  Dashboard
                </Link>
              </Button>
            </div>
          ) : null}
        </Container>
      </div>
    </header>
  );
}
