import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <Container className="py-24">
      <SectionHeading
        title="Register"
        description="This page is coming soon."
      />
    </Container>
  );
}
