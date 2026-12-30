import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Container className="py-24">
      <SectionHeading
        title="Contact"
        description="This page is coming soon."
      />
    </Container>
  );
}
