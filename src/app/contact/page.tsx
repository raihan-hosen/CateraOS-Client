"use client";

import { useState } from "react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const target = e.target as HTMLFormElement;
    const nameEl = target.elements.namedItem("name") as HTMLInputElement | null;
    const emailEl = target.elements.namedItem("email") as HTMLInputElement | null;
    const subjectEl = target.elements.namedItem("subject") as HTMLInputElement | null;
    const messageEl = target.elements.namedItem("message") as HTMLTextAreaElement | null;

    const formData = {
      name: nameEl?.value || "",
      email: emailEl?.value || "",
      subject: subjectEl?.value || "",
      message: messageEl?.value || "",
    };

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to send message");
        toast.error(data.message || "Failed to send message");
        return;
      }

      setSuccess(true);
      setLoading(false);

      // Reset form
      target.reset();

      toast.success("Message sent successfully!");
    } catch (err) {
      console.error("Contact form error:", err);
      setError("Failed to connect to server");
      setLoading(false);
      toast.error("Failed to connect to server");
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Container className="mx-auto w-full max-w-3xl py-20 px-4">

        {/* Back link */}
        <div className="mb-8 flex items-center gap-2">
          <a
            href="/"
            className="text-muted-foreground hover:underline transition-colors"
          >
            ← Back to Home
          </a>
        </div>

        {/* Section Heading */}
        <SectionHeading
          title="Contact"
          description="Get in touch with us"
        />

        {/* Contact Form */}
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm mb-6">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 text-sm mb-6">
            Message sent successfully! We'll get back to you soon.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
              Name
            </label>
            <Input
              id="name"
              type="text"
              name="name"
              required
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <Input
              id="email"
              type="email"
              name="email"
              required
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
              Subject
            </label>
            <Input
              id="subject"
              type="text"
              name="subject"
              required
              placeholder="Subject"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
              Message
            </label>
            <Textarea
              id="message"
              name="message"
              rows={4}
              required
              placeholder="Your message..."
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Sending..." : "Send Message"}
          </Button>
        </form>

        {/* Contact Details Section */}
        <section className="mt-16 pt-16 border-t border-border">
          <Container className="flex flex-col sm:flex-row gap-6 items-center justify-center sm:items-start">
            {/* Left side: Contact info */}
            <div className="sm:w-1/2 text-center sm:text-left">
              <h3 className="font-heading text-2xl font-semibold text-featured mb-4">
                Contact Information
              </h3>

              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-primary flex-shrink-0 mt-1"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M2 3c4 15 4 15 4-3v-2c0-2-1.5-3-3.5-3S-3 2-3 3v2c0 2 4 3 4-3zm0 5c4 11 4 11 4-3v2c0 2 1.5 3 3.5 3s3-1 3-1v-2c0-2-1.5-3-3.5-3S-2 5-2 5zM9 18c2 3 6 3 6 0s-4-3-6-3S3 15 3 15s-4 3-6 3zm5.5-13l-3.5 6.86L15 6.31l-2.75 5.27L10 10.81l2.59 4.35zm-4.75 11.55l-3.45-6.53.09-.18-2.84-.55.18-2.84 3.45-6.53L5 17.91l2.98 5.63.09.18 2.84.55-.18 2.84zM8 13L5.08 8.35l-1.35-2.72L3.75 3l1.74-1.73.38.76L4.1 6.16l1.59 3.03L8 13z" />
                  </svg>
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="mt-1">123 Street, City, Country</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-primary flex-shrink-0 mt-1"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63 3.07 19.5 19.5 0 0 1-6 6A19.79 19.79 0 0 1 2 18v3a2 2 0 0 1-2 2 10 10 0 0 0-5 5 10 10 0 0 0 5 5v-2c0-1.5.5-3 1.5-4.23a7.78 7.78 0 0 1 2.16-2.45 7.79 7.79 0 0 1 2.8 0 7.78 7.79 0 0 1 2.16 2.45 10 10 0 0 0 5 5v2a2 2 0 0 1-2 2 5 5 0 0 0-5-5 5 5 0 0 0-5 5v-2c0-.14-.03-.28-.08-.42a6 6 0 0 0-3.27-.33 6 6 0 0 0-2.15 1.71 6 6 0 0 0 .82 2.13 6 6 0 0 0 2.17-.95 6 6 0 0 0 2.08-.41 6 6 0 0 0 1.23-1.69 6 6 0 0 0 .44-2.31 6 6 0 0 0-1.24-3.14zM8.31 15.08l-.46-.46a1.69 1.69 0 0 1 0-2.39l.46-.46a1.69 1.69 0 0 1 2.39 0l.46.46a1.69 1.69 0 0 1 0 2.39l-.46.46zM21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79zM2 9l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="mt-1">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-primary flex-shrink-0 mt-1"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2m0 2h16v2H4V6zm0 10h16v2H4v-2zm-5.3-5.3l1.34 1.34a1 1 0 0 0 .71 0l1.34-1.34 1.83 1.83a1 1 0 0 0 .82 0l-2.05-2.05a1 1 0 0 0-1.42 0L5.66 11.55a1 1 0 0 0 0 1.41l1.72 1.72z" />
                  </svg>
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="mt-1">info@cateraos.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Social links */}
            <div className="sm:w-1/2 flex justify-center sm:justify-start">
              <h3 className="font-heading text-2xl font-semibold text-featured mb-4">Follow Us</h3>

              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-primary/5 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  Facebook
                </a>

                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-primary/5 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2c5.523 0 10 4.477 10 10 0 2.448-.89 4.667-2.5 6.54l2.456 2.456a.75.75 0 0 1-1.06 1.06L14.327 18.1l1.447-1.447a.75.75 0 0 1-1.06 0L9.67 15.37 7.6 18.83a.75.75 0 1 1-1.06-1.06L3.286 12.36l1.438-1.438a.75.75 0 0 1 1.06 0l3.66 3.66 1.438-1.438a.75.75 0 1 1 1.06 1.06l-2.66 2.66a.75.75 0 0 1-1.06 0L12 2zm0 12c-3.866 0-7-3.134-7-7 0-1.294.407-2.53.968-3.57.075.055.152.105.23.15.89.93 2.11 1.75 3.93 1.65 5.88.93.93-.96 2.19-2.04 3.22-.63.61-1.33 1.04-2.15.93-1.03-.13-2.05-1.06-2.98-2.05-.6-.61-.93-1.46-.93-2.45 0-1.216.787-2.25 1.98-2.65.5-.17.87-.17.98 0 .11.2.22.32.33.46l1.83 1.83zM7.09 4.48a2 2 0 0 1 2.83 0L13 4.46a2 2 0 0 1 0 3.92l-1.61 1.61a2 2 0 0 1-2.83 0L7.09 8.4a2 2 0 0 1-2.82 0l-1.61-1.61a2 2 0 0 1 0-3.92z" />
                  </svg>
                  Instagram
                </a>

                <a
                  href="https://www.twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-primary/5 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.244 5.256l-2.577 6.877L11 15.388l5.882 1.885 1.187-2.576L14.823 2.343zM9.9 15.36l1.034-2.855L12 9.702l2.134 2.2L15 14.542l-2.045 2.654.885.17a1.81 1.81 0 0 1-1.828 1.77L13.9 17.88l-2.15-1.295z" />
                  </svg>
                  Twitter
                </a>
              </div>
            </div>
          </Container>
        </section>
      </Container>
    </main>
  );
}