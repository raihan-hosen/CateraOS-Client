import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "./container";
import { NewsletterForm } from "./newsletter-form";
import { Copyright } from "./copyright";
import { FacebookIcon, InstagramIcon, XIcon } from "@/components/icons/social-icons";

const quickLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/services", label: "Services" },
];

const contactInfo = [
  { icon: Mail, label: "hello@cateraos.com.bd", href: "mailto:hello@cateraos.com.bd" },
  { icon: Phone, label: "+880 1711-004820", href: "tel:+8801711004820" },
  { icon: MapPin, label: "Road 11, Banani, Dhaka 1213", href: null },
];

const socials = [
  { href: "https://x.com/cateraos", label: "CateraOS on X", Icon: XIcon },
  { href: "https://facebook.com/cateraos", label: "CateraOS on Facebook", Icon: FacebookIcon },
  { href: "https://instagram.com/cateraos", label: "CateraOS on Instagram", Icon: InstagramIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background text-foreground">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <Link href="/" className="font-heading text-2xl font-semibold tracking-tight">
            Catera<span className="text-primary">OS</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Bangladesh&apos;s trusted online catering marketplace for comparing verified menus and booking memorable events.
          </p>
          <div className="flex items-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-white">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h3 className="font-heading text-base font-semibold">Quick Links</h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
            {quickLinks.map(link => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-primary">{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-heading text-base font-semibold">Contact Info</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            {contactInfo.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-start gap-3">
                <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                {href ? <a href={href} className="transition-colors hover:text-primary">{label}</a> : <span>{label}</span>}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-base font-semibold">Newsletter</h3>
          <p className="mt-4 text-sm text-muted-foreground">Get seasonal menu updates and festive catering offers.</p>
          <NewsletterForm className="mt-4" />
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-sm text-muted-foreground sm:flex-row">
          <Copyright />
          <div className="flex gap-5">
            <Link href="/privacy" className="transition-colors hover:text-primary">Privacy Policy</Link>
            <Link href="/terms" className="transition-colors hover:text-primary">Terms of Service</Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
