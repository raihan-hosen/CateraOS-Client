import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { DashboardRedirect } from "@/components/dashboard-redirect";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <Container className="py-16">
      <DashboardRedirect />
    </Container>
  );
}
