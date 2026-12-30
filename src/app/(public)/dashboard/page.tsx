import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { DashboardWelcome } from "@/components/dashboard-welcome";

export const metadata: Metadata = { title: "Dashboard" };

/**
 * Placeholder dashboard — the landing spot after login and the target
 * of the avatar menu's "Dashboard" link. Real booking management comes
 * in a later task.
 */
export default function DashboardPage() {
  return (
    <Container className="flex flex-col items-center gap-6 py-24">
      <SectionHeading
        title="Your Dashboard"
        description="Bookings, payments and saved menus will live here — coming soon."
      />
      <DashboardWelcome />
    </Container>
  );
}
