import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { DashboardWelcome } from "@/components/dashboard-welcome";

export const metadata: Metadata = { title: "Dashboard" };

/**
 * Dashboard page – shows the user's role and a welcome message.
 * Redirect logic is handled by the navbar hook on mount.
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
