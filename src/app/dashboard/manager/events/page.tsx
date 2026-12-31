"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { useNavigate, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { toast } from "sonner";

interface Event {
  id: string;
  bookingId: string;
  customerName: string;
  eventType: string;
  eventDate: string;
  location: string;
  guests: number;
  packageName: string;
  status: string;
  startedAt?: string;
  completedAt?: string;
}

export default function ManagerEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [showStatusConfirm, setShowStatusConfirm] = useState<{
    bookingId: string;
    currentStatus: string;
    newStatus: string;
  } | null>(null);
  const navigate = useNavigate();
  const searchParams = useSearchParams();
  const toast = toast;

  // Fetch events on mount
  useEffect(() => {
    // Simulate fetching events - in real app, would fetch from API
    const sampleEvents: Event[] = [
      {
        id: "#E001",
        bookingId: "#101",
        customerName: "John Doe",
        eventType: "Wedding",
        eventDate: "2024-06-15",
        location: "Dhaka",
        guests: 120,
        packageName: "Wedding Package",
        status: "Upcoming",
      },
      {
        id: "#E002",
        bookingId: "#102",
        customerName: "Jane Smith",
        eventType: "Corporate",
        eventDate: "2024-07-20",
        location: "Chittagong",
        guests: 50,
        packageName: "Corporate Package",
        status: "Ongoing",
        startedAt: "2024-07-20T10:00:00Z",
      },
      {
        id: "#E003",
        bookingId: "#103",
        customerName: "Bob Wilson",
        eventType: "Birthday",
        eventDate: "2024-08-10",
        location: "Sylhet",
        guests: 30,
        packageName: "Birthday Package",
        status: "Completed",
        completedAt: "2024-08-10T22:00:00Z",
      },
      {
        id: "#E004",
        bookingId: "#104",
        customerName: "Alice Rahman",
        eventType: "Anniversary",
        eventDate: "2024-09-05",
        location: "Dhaka",
        guests: 80,
        packageName: "Premium Package",
        status: "Upcoming",
      },
      {
        id: "#E005",
        bookingId: "#105",
        customerName: "Tom Ahmed",
        eventType: "Wedding",
        eventDate: "2024-10-20",
        location: "Chittagong",
        guests: 150,
        packageName: "Wedding Package",
        status: "Ongoing",
        startedAt: "2024-10-15T14:00:00Z",
      },
    ];

    setEvents(sampleEvents);
  }, []);

  // Get valid status transitions
  const getValidTransitions = (status: string): string[] => {
    const transitions: string[] = [];

    switch (status) {
      case "Upcoming":
        transitions.push("Ongoing");
        break;
      case "Ongoing":
        transitions.push("Completed");
        break;
      case "Completed":
      case "Cancelled":
      case "Rejected":
        // No transitions
        break;
    }

    return transitions;
  };

  const handleStatusChange = (bookingId: string, currentStatus: string, newStatus: string) => {
    setShowStatusConfirm(null);

    const newEvents = events.map(event =>
      event.bookingId === bookingId
        ? { ...event, status: newStatus }
        : event
    );

    setEvents(newEvents);
    toast({
      title: "Status Updated",
      description: `Event #${bookingId} status changed to ${newStatus}.`,
    });
  };

  return (
    <main className="min-h-screen bg-background">
      <Sidebar role="manager" />
      <div className="ml-64 flex flex-col min-h-screen overflow-hidden md:ml-84">
        <Header role="manager" onLogout={() => {}} />
        <div className="flex-1 p-6 overflow-x-auto">
          <Container>
            <SectionHeading
              title="Event Management"
              description="Track and manage event statuses"
            />

            {/* Events Summary */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-background rounded-lg border border-border p-4">
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  {events.filter(e => e.status === "Upcoming").length}
                </h3>
                <p className="text-muted-foreground">Upcoming</p>
              </div>
              <div className="bg-background rounded-lg border border-border p-4">
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  {events.filter(e => e.status === "Ongoing").length}
                </h3>
                <p className="text-muted-foreground">Ongoing</p>
              </div>
              <div className="bg-background rounded-lg border border-border p-4">
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  {events.filter(e => e.status === "Completed").length}
                </h3>
                <p className="text-muted-foreground">Completed</p>
              </div>
            </div>

            {/* Events Table */}
            {events.length === 0 ? (
              <p className="text-muted-foreground mb-6">No events found.</p>
            ) : (
              <div className="bg-background rounded-lg border border-border p-6">
                <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
                  Events List
                </h3>

                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left text-xs font-medium text-muted-foreground">
                        Event ID
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground">
                        Customer
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground">
                        Event Type
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground">
                        Date
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground">
                        Guests
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground">
                        Package
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground">
                        Status
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((event) => (
                      <tr key={event.id} className="border-b transition-colors hover:bg-muted/50">
                        <td className="font-medium">{event.id}</td>
                        <td>{event.customerName}</td>
                        <td>{event.eventType}</td>
                        <td>{event.eventDate}</td>
                        <td>{event.guests}</td>
                        <td>{event.packageName}</td>
                        <td>
                          <StatusBadge status={event.status} />
                        </td>
                        <td>
                          {event.status === "Upcoming" && (
                            <Button
                              onClick={() =>
                                setShowStatusConfirm({
                                  bookingId: event.bookingId,
                                  currentStatus: event.status,
                                  newStatus: "Ongoing",
                                })
                              }
                              className="text-sm text-primary"
                            >
                              Start
                            </Button>
                          )}

                          {event.status === "Ongoing" && (
                            <Button
                              onClick={() =>
                                setShowStatusConfirm({
                                  bookingId: event.bookingId,
                                  currentStatus: event.status,
                                  newStatus: "Completed",
                                })
                              }
                              className="text-sm text-success"
                            >
                              Complete
                            </Button>
                          )}

                          {event.startedAt && (
                            <span className="text-xs text-muted-foreground ml-2">
                              Started: {event.startedAt}
                            </span>
                          )}

                          {event.completedAt && (
                            <span className="text-xs text-muted-foreground ml-2">
                              Completed: {event.completedAt}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Status Change Confirm Dialog */}
            {showStatusConfirm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                <div className="bg-background rounded-lg border border-border p-6 max-w-sm">
                  <h3 className="font-heading font-semibold text-foreground mb-4">
                    Change Event Status
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Change "{showStatusConfirm.currentStatus}" to "{showStatusConfirm.newStatus}"?
                  </p>
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => setShowStatusConfirm(null)}
                      className="w-24 rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted hover:text-foreground transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() =>
                        handleStatusChange(
                          showStatusConfirm.bookingId,
                          showStatusConfirm.currentStatus,
                          showStatusConfirm.newStatus
                        )
                      }
                      className="w-24 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      {showStatusConfirm.newStatus}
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