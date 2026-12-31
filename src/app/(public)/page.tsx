import { Inter, Playfair_Display } from "next/font/google";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { metadata } from "@/app/(public)/metadata";
import { HomeFeatured } from "@/components/HomeFeatured";

const inter = {
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
};

const playfairDisplay = {
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
};

export default function Home() {
  return (
    <main>
      <Container className="mx-auto w-full max-w-7xl px-4 py-12">
        
        {/* Hero Section */}
        <section className="py-24 sm:py-32 border-b border-border">
          <div className="flex flex-col items-center gap-6">
            <h1 className="max-w-2xl font-heading text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Great food for every occasion
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground mt-4">
              Compare verified catering packages across Bangladesh and book the
              right kitchen for your event in minutes.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
              <Button size="lg" className="px-6">
                Explore Catering Services
              </Button>
              <Button variant="outline" size="lg" className="px-6">
                Become a Catering Partner
              </Button>
            </div>
          </div>
        </section>

        {/* Popular Categories */}
        <section className="py-16 sm:py-20 border-t border-border">
          <Container className="flex flex-col items-center gap-10">
            <SectionHeading
              title="Popular Categories"
              description="Browse curated menus tailored to the scale and spirit of your gathering."
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[["Wedding", "Wedding catering banquet spread"], ["Corporate", "Corporate event buffet table"], ["Birthday", "Birthday celebration catering table"], ["Outdoor", "Outdoor garden catering setup"], ["Family Gathering", "Family gathering dinner table"]].map(([title, description]) => (
                <Card key={title} className="hover:translate-y-1 hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl">
                      {title}
                    </CardTitle>
                    <CardDescription>{description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" size="sm">
                      View menus
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* Featured Packages Section - Client Component */}
        <section className="py-20 sm:py-24 border-t border-border">
          <Container className="flex flex-col items-center gap-8">
            <SectionHeading
              title="Featured Packages"
              description="Hand-picked catering packages for your special event"
            />
            <HomeFeatured />
          </Container>
        </section>

        {/* How It Works Section */}
        <section className="py-20 sm:py-24 border-t border-border">
          <Container className="flex flex-col items-center gap-8">
            <h2 className="font-heading text-3xl font-semibold text-center text-featured">
              How It Works
            </h2>
            <div className="flex flex-col items-center gap-4 max-w-2xl">
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-primary/5">
                <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm">
                  1
                </span>
                <div>
                  <p className="font-medium">Explore</p>
                  <p className="text-sm text-muted-foreground">Browse verified catering packages across Bangladesh</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-primary/5">
                <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm">
                  2
                </span>
                <div>
                  <p className="font-medium">Submit Details</p>
                  <p className="text-sm text-muted-foreground">Share your event details and requirements</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-primary/5">
                <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm">
                  3
                </span>
                <div>
                  <p className="font-minute">Get Confirmation</p>
                  <p className="text-sm text-muted-foreground">Receive instant quotes and confirm your booking</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-primary/5">
                <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm">
                  4
                </span>
                <div>
                  <p className="font-minute">Enjoy</p>
                  <p className="text-sm text-muted-foreground">Enjoy your event with verified caterers</p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 sm:py-24 border-t border-border">
          <Container className="flex flex-col items-center gap-8">
            <h2 className="font-heading text-3xl font-semibold text-center text-featured">
              Why Choose CateraOS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl">
              <div className="p-6 rounded-lg border border-border bg-background text-center hover:translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-primary/5 mx-auto flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-primary"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    focusable="false"
                  >
                    <path d="M17 2H17a5 5 0 0 0 0 10h2m0 0H5a5 5 0 0 0 0 10h14m0-10a1 1 0 0 1 0 2h14a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2h14m-5-6a1 1 0 0 0-1 1H3a1 1 0 0 0-1 1H2a1 1 0 0 1-1-1H0a1 1 0 0 1-1-1v22a1 1 0 0 1 1 1h22a1 1 0 0 1 1 1v-2a1 1 0 0 1 0-2H2a1 1 0 0 1-1-1H0a1 1 0 0 1-1-1z"></path>
                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"></circle>
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold text-center text-primary">
                  Verified Partners
                </h3>
                <p className="text-sm text-muted-foreground text-center">
                  All caterers are verified and reviewed
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-background text-center hover:translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-secondary/5 mx-auto flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-secondary"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    focusable="false"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold text-center text-secondary">
                  Transparent Pricing
                </h3>
                <p className="text-sm text-muted-foreground text-center">
                  No hidden costs or negotiation
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-background text-center hover:translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-tertiary/5 mx-auto flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-tertiary"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    focusable="false"
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    <path d="M14.31 8.31l.46.46a1.69 1.69 0 0 1 0 2.39l-.46.46a1.69 1.69 0 0 1-2.39 0L9.5 11.69a1.75 1.75 0 0 0-1.1 1.35 1.69 1.69 0 0 0 .69 2.8l.45.45a1.69 1.69 0 0 1 2.39 0l.45-.45a1.69 1.69 0 0 1 0-2.39z"></path>
                    <line x1="17" y1="7" x2="23" y2="7"></line>
                    <line x1="17" y1="4" x2="23" y2="4"></line>
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold text-center text-tertiary">
                  Instant Booking
                </h3>
                <p className="text-sm text-muted-foreground text-center">
                  Book confirmed instantly
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Testimonials Section - hidden until API exists */}
        <section
          id="testimonials"
          className="py-20 sm:py-24 border-t border-border hidden"
        >
          <Container className="flex flex-col items-center gap-8">
            <h2 className="font-heading text-3xl font-semibold text-center text-featured">
              Client Testimonials
            </h2>
            <p className="text-muted-foreground text-center">
              Reviews will appear here once the testimonials API exists
            </p>
          </Container>
        </section>

        {/* Partner CTA Section */}
        <section className="py-24 sm:py-32 border-t border-border">
          <Container className="flex flex-col items-center gap-8">
            <h2 className="font-heading text-3xl font-semibold text-center text-featured">
              Partner with CateraOS
            </h2>
            <p className="text-lg text-muted-foreground text-center max-w-xl">
              Join our network of verified caterers and grow your business. List your
              packages, reach more clients, and get booked faster.
            </p>
            <Button
              size="lg"
              className="mt-6 px-8"
              style={{ background: 'linear-gradient(135deg, #ff6b35, #f78c6a)' }}
            >
              Become a Partner
            </Button>
          </Container>
        </section>
      </Container>
    </main>
  );
}