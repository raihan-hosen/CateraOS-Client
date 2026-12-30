import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";

export const metadata: Metadata = { title: "Catering Services" };

export default function ServicesPage() {
  return (
    <Container className="py-24">
      <SectionHeading
        title="Catering Services"
        description="This page is coming soon."
      />
    </Container>
  );
}
