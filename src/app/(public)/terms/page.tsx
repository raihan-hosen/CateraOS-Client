import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <main className="bg-background py-14">
      <Container className="max-w-3xl">
        <SectionHeading align="left" title="Terms of Service" description="The rules for using CateraOS." className="mb-8" />
        <div className="space-y-6 text-sm leading-7 text-muted-foreground">
          <section><h2 className="font-heading text-lg font-semibold text-foreground">Bookings</h2><p className="mt-2">Packages have a fixed price per person. The total shown after you submit a booking is calculated by the server from the stored package price and the number of guests — prices sent by the browser are ignored. A booking starts as Pending and moves through Confirmed, Preparation, In Progress and Completed. Customers may cancel only while a booking is Pending.</p></section>
          <section><h2 className="font-heading text-lg font-semibold text-foreground">Payments</h2><p className="mt-2">Payment is available only after an event is Completed. A booking is marked Paid only after our server verifies the payment with SSLCommerz. There are no quotations, negotiations, advance payments or partial payments on CateraOS.</p></section>
          <section><h2 className="font-heading text-lg font-semibold text-foreground">Reviews</h2><p className="mt-2">One review may be submitted per Completed booking by its owner. Reviews appear publicly with your name.</p></section>
          <section><h2 className="font-heading text-lg font-semibold text-foreground">Accounts</h2><p className="mt-2">You are responsible for keeping your account credentials safe. Administrators may deactivate accounts that misuse the platform. Contact hello@cateraos.com.bd with questions about these terms.</p></section>
        </div>
      </Container>
    </main>
  );
}
