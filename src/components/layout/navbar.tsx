"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X as CloseIcon } from "lucide-react";
import { cn } from "cn";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Container } from "./container";
import { BrandLogo } from "./brand-logo";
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
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-lg">
      <Container className="py-3">
        {/* Dark pill bar: logo left, links centre, actions right */}
        <div className="flex h-14 items-center justify-between gap-2 rounded-full bg-charcoal pl-3 pr-2 shadow-lg sm:h-16 sm:pl-4 sm:pr-3">
          <Link
            href="/"
            aria-label="CateraOS home"
            className="shrink-0 rounded-full py-1 pr-1 transition-opacity hover:opacity-90"
          >
            <BrandLogo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const active = isActiveLink(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-cream text-charcoal"
                      : "text-cream/75 hover:bg-cream/10 hover:text-cream"
                  )}
                >
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-charcoal"
                    />
                  ) : null}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href="tel:+8801711004820"
              aria-label="Call CateraOS"
              className="hidden size-9 items-center justify-center rounded-full text-cream/85 transition-colors hover:bg-cream/10 hover:text-cream lg:inline-flex"
            >
              <Phone className="size-4" aria-hidden="true" />
            </a>

            {isPending ? (
              // Keeps the bar from jumping while the session loads.
              <div
                aria-hidden="true"
                className="h-9 w-9 animate-pulse rounded-full bg-cream/15 md:w-36"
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
                    className={
                      link.href === "/login"
                        ? "text-cream/85 hover:bg-cream/10 hover:text-cream"
                        : "px-4"
                    }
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
              className="inline-flex size-9 items-center justify-center rounded-full text-cream transition-colors hover:bg-cream/10 md:hidden"
            >
              {open ? (
                <CloseIcon className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu — white card floating under the bar */}
      <div
        id="mobile-menu"
        className={cn("md:hidden", open ? "block" : "hidden")}
      >
        <Container className="pb-3">
          <div className="flex flex-col gap-1 rounded-lg border border-border bg-white p-3 shadow-lg">
            {navLinks.map((link) => {
              const active = isActiveLink(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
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
              <div className="mt-2 flex gap-2 border-t border-border pt-3">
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
              <div className="mt-2 border-t border-border pt-3">
                <Button variant="outline" asChild className="w-full">
                  <Link href="/dashboard" onClick={() => setOpen(false)}>
                    Dashboard
                  </Link>
                </Button>
              </div>
            ) : null}
          </div>
        </Container>
      </div>
    </header>
  );
}
