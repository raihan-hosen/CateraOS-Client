import Link from "next/link";
import { ArrowRight, BadgeCheck, ClipboardList, CreditCard, Heart, Search, ShieldCheck, Star, Timer, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { HomeFeatured } from "@/components/HomeFeatured";
import { Testimonials } from "@/components/testimonials";

const CATEGORIES = [
  { title: "Wedding", description: "Elegant banquet spreads for your big day", image: "/figma/category-wedding.jpg", query: "Wedding" },
  { title: "Corporate", description: "Polished buffet lunches and event catering", image: "/figma/category-corporate.jpg", query: "Corporate" },
  { title: "Birthday", description: "Fun, shareable menus for joyful parties", image: "/figma/category-birthday.jpg", query: "Birthday" },
  { title: "Outdoor", description: "Garden and rooftop meals in fresh air", image: "/figma/category-outdoor.jpg", query: "Outdoor" },
  { title: "Family Gathering", description: "Home-style favourites for everyone", image: "/figma/category-family.jpg", query: "Family Gathering" },
];

const STEPS = [
  { icon: Search, title: "Explore", text: "Browse verified catering packages and menus across Bangladesh." },
  { icon: ClipboardList, title: "Submit Details", text: "Share your event date, location, guests and special requests." },
  { icon: BadgeCheck, title: "Get Confirmation", text: "The caterer reviews your request and confirms your booking." },
  { icon: UtensilsCrossed, title: "Enjoy", text: "Relax and enjoy great food with a verified catering team." },
];

const PERKS = [
  { icon: ShieldCheck, title: "Verified Partners", text: "Every caterer is reviewed before serving your event." },
  { icon: BadgeCheck, title: "Transparent Pricing", text: "One fixed price per person. No hidden costs or negotiation." },
  { icon: CreditCard, title: "Secure Payments", text: "Pay safely after your event is completed and verified." },
  { icon: Timer, title: "On-Time Delivery", text: "Starters, mains and desserts arrive right on schedule." },
  { icon: Heart, title: "Loved by Hosts", text: "Real reviews from real celebrations across the country." },
];

export default function Home() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="overflow-hidden">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Star className="h-3.5 w-3.5 fill-primary" aria-hidden /> Bangladesh's catering marketplace
            </p>
            <h1 className="mt-5 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Great food for every occasion
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
              Compare verified catering packages across Bangladesh and book the right kitchen for your event in minutes — weddings, corporate lunches, birthdays and family gatherings.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link href="/services">Explore Catering Services <ArrowRight className="ml-1 h-4 w-4" aria-hidden /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-7">
                <Link href="/about">How it works</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="flex -space-x-2" aria-hidden>
                {["/figma/avatar-1.jpg", "/figma/avatar-2.jpg", "/figma/avatar-3.jpg"].map(src => (
                  <img key={src} src={src} alt="" className="h-10 w-10 rounded-full border-2 border-background object-cover" loading="lazy" />
                ))}
              </span>
              <p className="text-sm text-muted-foreground"><strong className="text-foreground">Trusted by hosts</strong> for weddings, offices and family celebrations.</p>
            </div>
          </div>
          <img
            src="/figma/hero.jpg"
            alt="A long banquet table set with copper serving dishes and fresh flower centrepieces"
            className="h-72 w-full rounded-2xl object-cover shadow-xl sm:h-96 lg:h-[520px]"
          />
        </Container>
      </section>

      {/* Popular categories */}
      <section className="py-10 sm:py-14" aria-labelledby="categories-heading">
        <Container>
          <SectionHeading id="categories-heading" align="left" title="Popular Categories" description="Browse curated menus tailored to the scale and spirit of your gathering." className="mb-8" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES.map(cat => (
              <Link key={cat.title} href={`/services?category=${encodeURIComponent(cat.query)}`} className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <img src={cat.image} alt={`${cat.title} catering`} className="h-40 w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" />
                <span className="block p-4">
                  <span className="block font-heading text-lg font-semibold group-hover:text-primary">{cat.title}</span>
                  <span className="mt-1 block text-sm leading-5 text-muted-foreground">{cat.description}</span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured packages */}
      <section className="py-10 sm:py-14" aria-labelledby="featured-heading">
        <Container>
          <SectionHeading id="featured-heading" align="left" title="Featured Packages" description="Hand-picked catering packages for your special event — fixed price per person, confirmed by the server." className="mb-8" />
          <HomeFeatured />
          <p className="mt-8 text-center">
            <Button asChild variant="outline" className="rounded-full px-6"><Link href="/services">View all packages <ArrowRight className="ml-1 h-4 w-4" aria-hidden /></Link></Button>
          </p>
        </Container>
      </section>

      {/* How it works */}
      <section className="border-y border-border bg-muted/50 py-14 sm:py-20" aria-labelledby="how-heading">
        <Container>
          <SectionHeading id="how-heading" align="left" title="How It Works" description="From browsing to your first bite in four simple steps." className="mb-8" />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <span className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary"><step.icon className="h-5 w-5" aria-hidden /></span>
                  <span className="font-heading text-2xl font-semibold text-primary/25" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Why choose */}
      <section className="py-14 sm:py-20" aria-labelledby="why-heading">
        <Container>
          <SectionHeading id="why-heading" align="left" title="Why Choose CateraOS" description="Everything about booking catering — clear, verified and secure." className="mb-8" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PERKS.map(perk => (
              <div key={perk.title} className="rounded-xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-olive/10 text-olive"><perk.icon className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-4 font-heading text-base font-semibold leading-snug">{perk.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{perk.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials (only when reviews exist) */}
      <Testimonials />

      {/* Partner CTA */}
      <section className="bg-charcoal text-white" aria-labelledby="partner-heading">
        <Container className="flex flex-col items-start gap-6 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="partner-heading" className="font-heading text-3xl font-semibold leading-tight sm:text-4xl">Your next event deserves great food</h2>
            <p className="mt-3 text-base leading-7 text-white/70">Join our network of verified caterers and grow your business. List your packages, reach more clients, and get booked faster.</p>
          </div>
          <Button asChild size="lg" className="shrink-0 rounded-full px-7">
            <Link href="/register">Become a Partner <ArrowRight className="ml-1 h-4 w-4" aria-hidden /></Link>
          </Button>
        </Container>
      </section>
    </div>
  );
}
