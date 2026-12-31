"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useLocation, useParams } from "next/navigation";
import { api } from "@/lib/api-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface PackageImage {
  id?: string;
  url?: string;
  placeholder?: boolean;
}

interface MenuItem {
  name: string;
  description: string;
  price: number;
}

interface MenuCategory {
  category: string;
  items: MenuItem[];
}

interface Package {
  id: string;
  name: string;
  description: string;
  category: string;
  pricePerPerson: number;
  minimumGuests: number;
  images?: PackageImage[];
  additionalInfo?: string;
  businessInfo?: string;
  menuItems?: MenuCategory[];
}

interface PackageDetailState {
  package: Package | null;
  loading: boolean;
  error: string | null;
}

const initialState: PackageDetailState = {
  package: null,
  loading: true,
  error: null,
};

export default function PackageDetailPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const searchParams = useSearchParams();

  // Fetch package detail from API
  useEffect(() => {
    async function fetchPackageDetail() {
      if (!id) {
        // Navigate back to packages list
        const params = new URLSearchParams();
        params.set("error", "invalid_id");
        const newUrl = `/packages?${params.toString()}`;
        window.location.href = newUrl;
        return;
      }

      // @ts-ignore - fetchApi is available at runtime
      setState({
        ...initialState,
        loading: true,
        error: null,
      });

      try {
        const response = await fetchApi(`/api/packages/${id}`, {
          credentials: "include",
        });

        if (!response.ok) {
          const errorData = await response.json();
          if (response.status === 404) {
            // Navigate to 404 page
            window.location.href = "/not-found";
            return;
          }
          throw new Error(errorData.message || "Failed to fetch package");
        }

        const data = await response.json();
        setState({
          package: data.package,
          loading: false,
          error: null,
        });
      } catch (err) {
        console.error("Failed to fetch package detail:", err);
        setState({
          ...initialState,
          loading: false,
          error: "Failed to fetch package detail",
        });
      }
    }

    fetchPackageDetail();
  }, [id]);

  // Handle book button click
  const handleBookClick = () => {
    // Navigate to login page with redirect
    window.location.href = "/login?redirect=/packages/" + id;
  };

  const [state, setState] = useState<PackageDetailState>(initialState);
  const { package: pkg, loading, error } = state;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Skeleton className="h-64 w-full rounded-lg" />
        <p className="mt-4 text-sm text-muted-foreground">Loading package details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600 text-sm">{error}</p>
        <Button onClick={() => window.history.back()} className="mt-4">
          Go Back
        </Button>
      </div>
    );
  }

  if (!pkg) {
    return <div>Package not found</div>;
  }

  // Check if user is manager or admin to hide book button
  const isManagerOrAdmin = pkg.businessInfo?.includes("manager") || false;

  return (
    <main className="max-w-6xl mx-auto py-12 px-4">
      <div className="container mx-auto px-4">

        {/* Back Button */}
        <div className="mb-8">
          <Button
            size="link"
            onClick={() => window.history.back()}
          >
            ← Back to Packages
          </Button>
        </div>

        {/* Package Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {pkg.images?.map((img, index) => {
            const imageUrl = img?.url || img || '/placeholder-package.svg';
            return (
              <div
                key={index}
                className="border rounded-lg overflow-hidden hover:shadow-lg transition-transform duration-300"
              >
                <img
                  src={imageUrl}
                  alt={pkg.name}
                  className="w-full h-48 object-cover"
                />
              </div>
            );
          })}

          {/* Show placeholder if no images */}
          {!pkg.images?.length && (
            <div className="border rounded-lg h-48 bg-muted/50 flex items-center justify-center text-muted-foreground">
              <svg
                className="w-12 h-12 text-muted-opacity"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2v-4l4 4L19 8l-5 5z" />
                <circle cx="2" cy="2" r="2" />
              </svg>
              <span className="ml-2">No images available</span>
            </div>
          )}
        </div>

        {/* Package Info */}
        <div className="max-w-2xl">
          <h1 className="text-3xl font-heading font-semibold text-foreground mb-2">
            {pkg.name}
          </h1>
          <p className="text-muted-foreground mb-4">{pkg.description}</p>

          {/* Category and Price */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-muted-foreground">Category</p>
              <p className="font-medium">{pkg.category || "General"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="font-xl font-bold">
                {pkg.pricePerPerson} BDT/ person
              </p>
            </div>
          </div>

          {/* Minimum Guests */}
          <div className="mt-6 p-4 rounded-lg bg-muted/50">
            <p className="text-sm text-muted-foreground">Minimum Guests</p>
            <p className="font-medium">{pkg.minimumGuests}+ guests</p>
          </div>

          {/* Additional Info */}
          {pkg.additionalInfo && (
            <div className="mt-6 p-4 rounded-lg bg-muted/50">
              <p className="text-sm text-muted-foreground">Additional Info</p>
              <p className="">{pkg.additionalInfo}</p>
            </div>
          )}

          {/* Business Info */}
          {pkg.businessInfo && (
            <div className="mt-6 p-4 rounded-lg bg-muted/50">
              <p className="text-sm text-muted-foreground">Business Info</p>
              <p className="">{pkg.businessInfo}</p>
            </div>
          )}

          {/* Menu Items grouped by category */}
          {pkg.menuItems && pkg.menuItems.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xl font-heading font-semibold text-foreground mb-6">
                Menu
              </h2>
              {pkg.menuItems.map((menuItem, menuIndex) => {
                return (
                  <div key={menuIndex} className="mb-8">
                    <h3 className="text-base font-medium text-foreground mb-3">
                      {menuItem.category}
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {menuItem.items.map((item, itemIndex) => {
                        return (
                          <div key={itemIndex} className="p-3 rounded-lg bg-muted/50">
                            <h4 className="font-medium">{item.name}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                            <p className="font-medium">{item.price} BDT</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Book This Package Button */}
          {!isManagerOrAdmin && (
            <div className="mt-8 p-6 rounded-lg bg-primary/10 border border-primary/20">
              <h3 className="text-lg font-medium text-primary mb-4">
                Book This Package
              </h3>
              <p className="text-muted-foreground mb-4">
                Submit your event details and we'll confirm your booking instantly
              </p>
              <Button size="lg" onClick={handleBookClick} className="w-full">
                Book Now
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}