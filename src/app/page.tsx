import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { ToastDemo } from "@/components/toast-demo";
import { Button } from "@/components/ui/button";

const categories = [
  { title: "Wedding", description: "Wedding catering banquet spread" },
  { title: "Corporate", description: "Corporate event buffet table" },
  { title: "Birthday", description: "Birthday celebration catering table" },
  { title: "Outdoor", description: "Outdoor garden catering setup" },
  { title: "Family Gathering", description: "Family gathering dinner table" },
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="py-20 sm:py-28">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h1 className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Great food for every occasion
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Compare verified catering packages across Bangladesh and book the
            right kitchen for your event in minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" className="px-6">
              Explore Catering Services
            </Button>
            <Button variant="outline" size="lg" className="px-6">
              Become a Catering Partner
            </Button>
            <ToastDemo />
          </div>
        </Container>
      </section>

      {/* Popular Categories */}
      <section className="border-t border-border py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            title="Popular Categories"
            description="Browse curated menus tailored to the scale and spirit of your gathering."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Card key={category.title}>
                <CardHeader>
                  <CardTitle className="font-heading text-xl">
                    {category.title}
                  </CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm">
                    View menus
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
