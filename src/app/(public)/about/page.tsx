import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, ChefHat, Clock, HeartHandshake, ShieldCheck, Wallet } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about CateraOS — connecting people with trusted local caterers for every occasion.",
};

const customerCards = [
  { icon: Clock, title: "Save time", text: "Compare packages, see real menus and pricing, and book without endless phone calls." },
  { icon: Wallet, title: "Clear pricing", text: "Every package shows a fixed price per person, so you know the total before you book." },
  { icon: CalendarCheck, title: "Stress-free events", text: "Track your booking from request to completion and pay securely when the event is done." },
];

const catererCards = [
  { icon: ChefHat, title: "More bookings", text: "Showcase your packages to people actively planning weddings, corporate events, and family gatherings." },
  { icon: HeartHandshake, title: "Direct relationships", text: "Receive clear booking requests with event details, guest counts, and special instructions." },
  { icon: ShieldCheck, title: "Trusted platform", text: "Build credibility through real reviews from completed events and a transparent workflow." },
];

function FeatureCard({ icon: Icon, title, text }: { icon: typeof Clock; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-border/60 bg-[#FBF6F1] py-16 sm:py-20">
        <Container className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">About CateraOS</p>
          <h1 className="mx-auto mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Good food, thoughtfully planned
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            CateraOS connects people with trusted local caterers across Bangladesh — making it easy to find the right menu for every occasion.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading title="Our mission" description="We believe every gathering deserves food that feels special — without the stress of planning it alone." />
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
              From intimate family dinners to large weddings, CateraOS brings customers and caterers together in one place. Customers get transparent packages and a simple booking flow; caterers get a clear way to manage menus, requests, and events.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading title="How it helps customers" description="Everything you need to plan the food for your event with confidence." />
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {customerCards.map((card) => <FeatureCard key={card.title} {...card} />)}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading title="How it helps caterers" description="Tools that help great kitchens focus on cooking, not coordination." />
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {catererCards.map((card) => <FeatureCard key={card.title} {...card} />)}
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="rounded-3xl bg-charcoal px-6 py-12 text-center text-cream shadow-sm sm:px-10">
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Ready to plan your next event?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-cream/75 sm:text-base">Browse packages made for real celebrations, or get in touch and we&apos;ll help you find the right fit.</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button asChild className="rounded-full px-6"><Link href="/services">Browse packages</Link></Button>
              <Button asChild variant="outline" className="rounded-full border-cream/30 bg-transparent px-6 text-cream hover:bg-cream/10 hover:text-cream"><Link href="/contact">Contact us</Link></Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
