"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { useNavigate, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { toast } from "sonner"

interface Booking {
  id: string;
  customerName: string;
  eventType: string;
  eventDate: string;
  location: string;
  guests: number;
  packageName: string;
  totalAmount: number;
  status: string;
  paymentStatus: string;
}

export default function ManagerBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [showConfirm, setShowConfirm] = useState<{
    type: "accept" | "reject" | "move";
    booking: Booking;
  } | null>(null);
  const navigate = useNavigate();
  const searchParams = useSearchParams();
  const toast = toast;

  // Fetch bookings on mount
  useEffect(() => {
    const sampleBookings: Booking[] = [
      {
        id: "#101",
        customerName: "John Doe",
        eventType: "Wedding",
        eventDate: "2024-06-15",
        location: "Dhaka",
        guests: 120,
        packageName: "Wedding Package",
        totalAmount: 60000,
        status: "Pending",
        paymentStatus: "Pending",
      },
      {
        id: "#102",
        customerName: "Jane Smith",
        eventType: "Corporate",
        eventDate: "2024-07-20",
        location: "Chittagong",
        guests: 50,
        packageName: "Corporate Package",
        totalAmount: 25000,
        status: "Confirmed",
        paymentStatus: "Pending",
      },
      {
        id: "#103",
        customerName: "Bob Wilson",
        eventType: "Birthday",
        eventDate: "2024-08-10",
        location: "Sylhet",
        guests: 30,
        packageName: "Birthday Package",
        totalAmount: 10500,
        status: "Preparation",
        paymentStatus: "Pending",
      },
    ];

    setBookings(sampleBookings);
  }, []);

  const getValidTransitions = (status: string) => {
    if (status === "Pending") return ["Accept", "Reject"];
    if (status === "Confirmed") return ["Move to Preparation"];
    if (status === "Preparation") return ["Move to In Progress"];
    if (status === "In Progress") return ["Complete"];
    return [];
  };

  const handleConfirmAction = (type: string) => {
    if (!editingBooking) return;

    setShowConfirm(null);

    try {
      if (type === "accept") {
        setBookings(
          bookings.map((b) => (b.id === editingBooking.id ? { ...editingBooking, status: "Confirmed" } : b))
        );
        toast({
          title: "Success",
          description: `Booking #${editingBooking.id} has been accepted.`,
        });
      } else if (type === "reject") {
        setBookings(
          bookings.map((b) => (b.id === editingBooking.id ? { ...editingBooking, status: "Rejected" } : b))
        );
        toast({
          title: "Rejected",
          description: `Booking #${editingBooking.id} has been rejected.`,
        });
      } else if (type === "move") {
        const transitions = getValidTransitions(editingBooking.status);
        if (transitions.includes("Move to Preparation")) {
          setBookings(
            bookings.map((b) =>
              b.id === editingBooking.id ? { ...editingBooking, status: "Preparation" } : b
            )
          );
          toast({
            title: "Status Updated",
            description: `Booking #${editingBooking.id} moved to Preparation.`,
          });
        }
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to perform action",
        variant: "destructive",
      });
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Sidebar role="manager" />
      <div className="ml-64 flex flex-col min-h-screen overflow-hidden md:ml-84">
        <Header role="manager" onLogout={() => {}} />
        <div className="flex-1 p-6 overflow-x-auto">
          <Container>
            <SectionHeading
              title="Manage Bookings"
              description="View and manage all booking requests"
            />

            <div className="bg-background rounded-lg border border-border p-4 mb-6">
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {bookings.length} bookings found
              </h3>
            </div>

            {/* Bookings Summary */}
            {bookings.length > 0 && (
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-background rounded-lg border border-border p-3">
                  <p className="font-medium text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold">{bookings.filter((b) => b.status === "Pending").length}</p>
                </div>
                <div className="bg-background rounded-lg border border-border p-3">
                  <p className="font-medium text-muted-foreground">Confirmed</p>
                  <p className="text-2xl font-bold">{bookings.filter((b) => b.status === "Confirmed").length}</p>
                </div>
              </div>
            )}

            {/* Bookings List */}
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-background rounded-lg border border-border p-4 mb-3"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-heading text-sm font-medium text-foreground">
                    {booking.eventType} Booking
                  </h4>
                  <StatusBadge status={booking.status} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Date: {booking.eventDate}, Guests: {booking.guests}
                </p>
                <p className="text-medium">৳ {booking.totalAmount.toLocaleString()}</p>
                <div className="mt-2 flex gap-2">
                  {getValidTransitions(booking.status).length > 0 && (
                    <Button
                      onClick={() => setEditingBooking(booking)}
                      className="text-sm text-primary"
                    >
                      {getValidTransitions(booking.status)[0]}
                    </Button>
                  )}
                  <Button
                    onClick={() => setEditingBooking(booking)}
                    className="text-sm text-foreground"
                  >
                    Detail
                  </Button>
                </div>
              </div>
            ))}

            {/* Confirm Dialog - simplified */}
            {showConfirm && (
              <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center">
                <div className="bg-background rounded-lg border border-border p-6 max-w-sm">
                  <h3 className="font-heading font-semibold text-foreground mb-4">
                    {showConfirm.type === "accept" ? "Accept Booking" : showConfirm.type === "reject" ? "Reject Booking" : "Move Status"}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Are you sure you want to {showConfirm.type === "accept" ? "accept" : showConfirm.type === "reject" ? "reject" : "move the status of"} this booking?
                  </p>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setShowConfirm(null)} className="px-4 py-2 rounded border border-border hover:bg-muted transition-colors">Cancel</button>
                    <button onClick={() => handleConfirmAction(showConfirm.type)} className="px-4 py-2 rounded bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                      {showConfirm.type === "accept" ? "Accept" : showConfirm.type === "reject" ? "Reject" : "Move"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </Container>
        </div>
      </div>
    </main>
  );
}