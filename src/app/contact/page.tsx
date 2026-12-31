"use client";

import { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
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
    const formData = {
      name: (target.elements.namedItem("name") as HTMLInputElement | null)?.value || "",
      email: (target.elements.namedItem("email") as HTMLInputElement | null)?.value || "",
      subject: (target.elements.namedItem("subject") as HTMLInputElement | null)?.value || "",
      message: (target.elements.namedItem("message") as HTMLTextAreaElement | null)?.value || "",
    };
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        toast.success("Message sent successfully! We'll get back to you soon.");
        target.reset();
      } else {
        const msg = data.message || "Failed to send message";
        setError(msg);
        toast.error(msg);
      }
    } catch {
      const msg = "Network error. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <section className="border-b border-border/60 bg-[#FBF6F1] py-16 sm:py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Contact</p>
          <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Let&apos;s plan something delicious</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Questions about a package, booking, or custom menu? Send us a message and we&apos;ll get back to you.</p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <SectionHeading align="left" title="Contact information" description="Reach us directly or use the form and we'll respond as soon as possible." />
              <div className="mt-8 space-y-5 text-sm text-muted-foreground">
                <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><div><p className="font-medium text-foreground">Address</p><p className="mt-1">House 12, Road 5, Dhanmondi, Dhaka, Bangladesh</p></div></div>
                <div className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><div><p className="font-medium text-foreground">Phone</p><p className="mt-1">+880 1700-000000</p></div></div>
                <div className="flex items-start gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><div><p className="font-medium text-foreground">Email</p><p className="mt-1">hello@cateraos.com.bd</p></div></div>
                <div className="flex items-start gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><div><p className="font-medium text-foreground">Hours</p><p className="mt-1">Sat – Thu, 9:00 AM – 8:00 PM</p></div></div>
              </div>

              <div className="mt-10">
                <h3 className="font-heading text-xl font-semibold text-foreground">Follow us</h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href="https://www.facebook.com/cateraos" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-primary/5 transition-colors" aria-label="Facebook">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                    Facebook
                  </a>
                  <a href="https://www.instagram.com/cateraos" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-primary/5 transition-colors" aria-label="Instagram">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                    Instagram
                  </a>
                  <a href="https://x.com/cateraos" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-primary/5 transition-colors" aria-label="X">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                    X
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h2 className="font-heading text-2xl font-semibold text-foreground">Send a message</h2>
              <p className="mt-2 text-sm text-muted-foreground">We&apos;ll reply to the email address you provide.</p>

              {error && <p className="mt-4 rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive" role="alert">{error}</p>}
              {success && <p className="mt-4 rounded-lg border border-olive/20 bg-olive/5 px-4 py-3 text-sm text-olive" role="status">Message sent. We&apos;ll get back to you soon.</p>}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">Name *</label>
                    <Input id="name" name="name" required maxLength={100} placeholder="Your name" className="rounded-xl" />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">Email *</label>
                    <Input id="email" name="email" type="email" required maxLength={200} placeholder="you@example.com" className="rounded-xl" />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-foreground">Subject *</label>
                  <Input id="subject" name="subject" required maxLength={200} placeholder="How can we help?" className="rounded-xl" />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">Message *</label>
                  <Textarea id="message" name="message" required maxLength={2000} rows={6} placeholder="Tell us about your event..." className="rounded-xl" />
                </div>
                <Button type="submit" disabled={loading} className="w-full rounded-full sm:w-auto">
                  {loading ? "Sending..." : "Send message"}
                </Button>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
