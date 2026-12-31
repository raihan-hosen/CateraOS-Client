import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <main className="bg-background py-14">
      <Container className="max-w-3xl">
        <SectionHeading align="left" title="Privacy Policy" description="How CateraOS handles your information." className="mb-8" />
        <div className="space-y-6 text-sm leading-7 text-muted-foreground">
          <section><h2 className="font-heading text-lg font-semibold text-foreground">Information we collect</h2><p className="mt-2">Account details (name, email, phone, profile information), booking requests (event type, date, location, guests, special requests), payment transaction references from SSLCommerz, reviews, and messages you send through the contact form.</p></section>
          <section><h2 className="font-heading text-lg font-semibold text-foreground">How we use it</h2><p className="mt-2">To create and manage bookings, process payments, notify you about booking and payment changes, display reviews you submitted, and improve the service. We never sell your personal information.</p></section>
          <section><h2 className="font-heading text-lg font-semibold text-foreground">Payments</h2><p className="mt-2">Card and payment details are handled by SSLCommerz. CateraOS stores only the transaction reference, amount, currency and status returned by the gateway — never your full card number.</p></section>
          <section><h2 className="font-heading text-lg font-semibold text-foreground">Your choices</h2><p className="mt-2">You can update your profile at any time from your dashboard. To request deletion of your account data, contact us at hello@cateraos.com.bd.</p></section>
        </div>
      </Container>
    </main>
  );
}
