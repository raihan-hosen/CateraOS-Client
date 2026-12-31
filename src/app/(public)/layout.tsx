import { Suspense } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

/**
 * Layout for all public pages: navbar on top, page content in the middle,
 * footer at the bottom. Auth flows and the dashboard get their own layouts.
 */
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={<div className="h-[88px] bg-background" />}>
        <Navbar />
      </Suspense>
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  );
}
