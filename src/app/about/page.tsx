import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";

export default function AboutPage() {
  return (
    <main className="py-24">
      <Container className="mx-auto w-full max-w-7xl px-4">

        <SectionHeading
          title="Mission"
          description="Connecting people with authentic home-cooked meals from local caterers"
        />

        <div className="py-20 sm:py-32 border-b">
          <Container>
            <h2 className="font-heading text-3xl font-semibold text-center text-featured">
              Our Mission
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl">
              CateraOS exists to bridge the gap between home cooks and those seeking
              authentic, home-cooked meals. We believe everyone deserves access to
              freshly prepared, lovingly crafted food for their special occasions.
            </p>
          </Container>
        </div>

        <div className="py-20 sm:py-32 border-t">
          <Container>
            <h2 className="font-heading text-3xl font-semibold text-center text-featured">
              How It Helps Customers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl">
              <div className="p-6 rounded-lg border border-background text-center">
                <div className="w-12 h-12 rounded-full bg-primary/5 mx-auto flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17 2H17a5 5 0 0 0 0 10h2m0 0H5a5 5 0 0 0 0 10h14m0-10a1 1 0 0 1 0 2h14a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2h14m-5-6a1 1 0 0 0-1 1H3a1 1 0 0 0-1 1H2a1 1 0 0 1-1-1H0a1 1 0 0 1-1-1v22a1 1 0 0 1 1 1h22a1 1 0 0 1 1 1v-2a1 1 0 0 1 0-2H2a1 1 0 0 1-1-1H0a1 1 0 0 1-1-1z"></path>
                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"></circle>
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold text-center text-primary">Save Time</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Skip the grocery shopping and meal prep. Let us find you the perfect caterer for your event.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-background text-center">
                <div className="w-12 h-12 rounded-full bg-secondary/5 mx-auto flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-secondary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold text-center text-secondary">Save Money</h3>
                <p className="text-sm text-muted-foreground text-center">
                  No hidden costs or negotiation. Transparent pricing for every budget.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-background text-center">
                <div className="w-12 h-12 rounded-full bg-tertiary/5 mx-auto flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-tertiary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    <path d="M14.31 8.31l.46.46a1.69 1.69 0 0 1 0 2.39l-.46.46a1.69 1.69 0 0 1-2.39 0L9.5 11.69a1.75 1.75 0 0 0-1.1 1.35 1.69 1.69 0 0 0 .69 2.8l.45.45a1.69 1.69 0 0 1 2.39 0l.45-.45a1.69 1.69 0 0 1 0-2.39z"></path>
                    <line x1="17" y1="7" x2="23" y2="7"></line>
                    <line x1="17" y1="4" x2="23" y2="4"></line>
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold text-center text-tertiary">Stress-Free Events</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Find verified caterers, compare packages, and book with confidence.
                </p>
              </div>
            </div>
          </Container>
        </div>

        <div className="py-20 sm:py-32 border-t">
          <Container>
            <h2 className="font-heading text-3xl font-semibold text-center text-featured">
              How It Helps Caterers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl">
              <div className="p-6 rounded-lg border border-background text-center">
                <div className="w-12 h-12 rounded-full bg-primary/5 mx-auto flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17 2H17a5 5 0 0 0 0 10h2m0 0H5a5 5 0 0 0 0 10h14m0-10a1 1 0 0 1 0 2h14a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2h14m-5-6a1 1 0 0 0-1 1H3a1 1 0 0 0-1 1H2a1 1 0 0 1-1-1H0a1 1 0 0 1-1-1v22a1 1 0 0 1 1 1h22a1 1 0 0 1 1 1v-2a1 1 0 0 1 0-2H2a1 1 0 0 1-1-1H0a1 1 0 0 1-1-1z"></path>
                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"></circle>
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold text-center text-primary">More Bookings</h3>
                <p className="text-sm text-muted-foreground text-center">
                  List your packages, reach more clients, and get booked faster without commission fees.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-background text-center">
                <div className="w-12 h-12 rounded-full bg-secondary/5 mx-auto flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-secondary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 17l10 5 10-5M2 12l10 5 10-5"></path>
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold text-center text-secondary">No Commission</h3>
                <p className="text-sm text-muted-foreground text-center">
                  List your packages freely. Customers find you directly without platform fees.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-background text-center">
                <div className="w-12 h-12 rounded-full bg-tertiary/5 mx-auto flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-tertiary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    <path d="M14.31 8.31l.46.46a1.69 1.69 0 0 1 0 2.39l-.46.46a1.69 1.69 0 0 1-2.39 0L9.5 11.69a1.75 1.75 0 0 0-1.1 1.35 1.69 1.69 0 0 0 .69 2.8l.45.45a1.69 1.69 0 0 1 2.39 0l.45-.45a1.69 1.69 0 0 1 0-2.39z"></path>
                    <line x1="17" y1="7" x2="23" y2="7"></line>
                    <line x1="17" y1="4" x2="23" y2="4"></line>
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold text-center text-tertiary">Trusted Partnerships</h3>
                <p className="text-sm text-muted-foreground text-center">
                  All caterers are verified and reviewed. Build your reputation on authenticity and quality.
                </p>
              </div>
            </div>
          </Container>
        </div>

      </Container>
    </main>
  );
}