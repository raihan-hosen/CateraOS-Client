import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <Container className="py-24">
      <SectionHeading
        title="About Us"
        description="This page is coming soon."
      />
    </Container>
  );
}
