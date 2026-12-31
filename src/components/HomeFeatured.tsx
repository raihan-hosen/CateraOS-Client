"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Toaster } from "@/components/ui/sonner";
import { fetchApi } from "@/lib/api-client";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface Package {
  id: string;
  name: string;
  description: string;
  category: string;
  pricePerPerson: number;
  minimumGuests: number;
  images: string[];
}

interface HomeFeaturedProps {
  onPackageSelect?: (pkg: Package) => void;
}

export function HomeFeatured({ onPackageSelect }: HomeFeaturedProps = {}) {
  const [featuredPackages, setFeaturedPackages] = useState<Package[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Fetch featured packages from API
  async function loadPackages() {
    setIsLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/packages`, {
        credentials: "include",
      });

      if (!response.ok) {
        setFeaturedPackages([]);
        setError("Packages API coming soon");
        return;
      }

      const data = await response.json();
      setFeaturedPackages(
        (data.packages || []).map((pkg: any) => ({
          id: pkg.id,
          name: pkg.name,
          description: pkg.description || "",
          category: pkg.category || "General",
          pricePerPerson: pkg.pricePerPerson || 0,
          minimumGuests: pkg.minimumGuests || 1,
          images: pkg.images || [],
        }))
      );
      setError(null);
    } catch (err) {
      console.error("Failed to fetch packages:", err);
      setFeaturedPackages([]);
      setError("Packages data coming soon");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadPackages();
  }, []);

  // Handle view details click
  const handleViewDetails = (pkg: Package) => {
    router.push(`/package/${pkg.id}`);
    if (onPackageSelect) {
      onPackageSelect(pkg);
    }
  };

  // Handle error retry
  const retry = () => {
    setError(null);
    setFeaturedPackages([]);
    loadPackages();
  };

  return (
    <>

      {/* Loading and Empty States */}
      {isLoading && (
        <div className="col-span-2 text-center py-12">
          <div className="h-64 w-full rounded-lg bg-muted/50 flex items-center justify-center">
            <Skeleton className="h-16 w-full" />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Loading packages...</p>
        </div>
      )}

      {isLoading && error && (
        <div className="col-span-2 text-center py-8 text-center">
          <p className="text-sm text-muted-foreground">{error}</p>
          <Button onClick={retry} className="mt-3">Retry</Button>
        </div>
      )}

      {isLoading && !featuredPackages.length && (
        <div className="col-span-2 text-center py-12">
          <p className="text-sm text-muted-foreground">
            No featured packages available at the moment. Check back later!
          </p>
        </div>
      )}

      {/* Featured Packages Grid */}
      {!isLoading && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPackages.map((pkg) => (
            <Card
              key={pkg.id}
              className="group hover:translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <CardHeader className="p-4">
                <CardTitle className="font-heading text-base">
                  {pkg.name}
                </CardTitle>
                <span className="text-xs text-muted-foreground block">
                  {pkg.category}
                </span>
              </CardHeader>
              <CardContent className="p-4">
                <img
                  src={pkg.images[0] || '/placeholder-package.svg'}
                  alt={pkg.name}
                  className="w-full h-40 object-cover rounded-md mb-4 group-hover:opacity-90 transition-opacity"
                  style={{ height: '200px' }}
                />
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {pkg.description}
                </p>
                <div className="mt-3 flex items-start gap-2">
                  <span className="text-2xl font-bold text-primary">
                    {pkg.pricePerPerson} BDT/ person
                  </span>
                  <span className="text-xs text-muted-foreground">
                    · {pkg.minimumGuests}+ guests
                  </span>
                </div>
              </CardContent>
              <CardFooter className="p-4 justify-between">
                <Button
                  size="sm"
                  onClick={() => handleViewDetails(pkg)}
                  className="flex-1"
                >
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {(!isLoading || error) && !featuredPackages.length && (
        <div className="col-span-2 text-center py-12">
          <p className="text-sm text-muted-foreground">
            No featured packages available at the moment. Check back later!
          </p>
        </div>
      )}

    </>
  );
}