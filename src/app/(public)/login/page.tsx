import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <Container className="py-24">
      <SectionHeading title="Login" description="This page is coming soon." />
    </Container>
  );
}
