"use client";

import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";

interface BookingRequestFormProps {
  packageId: string;
  onClose: () => void;
}

export const BookingRequestForm = ({
  packageId,
  onClose,
}: BookingRequestFormProps) => {
  const [form, setForm] = useState({
    eventType: "",
    eventDate: "",
    location: "",
    guests: "",
    specialRequests: "",
  });
  const [errors, setErrors] = useState<{
    eventType?: string;
    eventDate?: string;
    location?: string;
    guests?: string;
    specialRequests?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [showEstimate, setShowEstimate] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) {
      const newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  };

  const validate = (): boolean => {
    const newErrors: any = {};
    let isValid = true;

    if (!form.eventType?.trim()) {
      newErrors.eventType = "Event type is required";
      isValid = false;
    }

    if (!form.eventDate) {
      newErrors.eventDate = "Event date is required";
      isValid = false;
    }

    if (!form.location?.trim()) {
      newErrors.location = "Location is required";
      isValid = false;
    }

    if (!form.guests?.trim() || parseInt(form.guests) <= 0) {
      newErrors.guests = "Guests must be a positive number";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          packageId,
          eventType: form.eventType,
          eventDate: form.eventDate,
          location: form.location,
          guests: parseInt(form.guests),
          specialRequests: form.specialRequests || "",
          totalAmount: 0, // Server will calculate
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setSubmitting(false);
        setErrors(data.errors || {});
        toast({
          title: "Error",
          description: data.message || "Failed to create booking",
          variant: "destructive",
        });
        return;
      }

      setSubmitting(false);
      setShowEstimate(true);
      onClose();
      toast({
        title: "Success",
        description: "Booking created successfully! Status: Pending. Awaiting payment confirmation.",
      });
    } catch (err) {
      setSubmitting(false);
      toast({
        title: "Error",
        description: "Failed to connect to server",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Event Type</label>
          <Input
            type="text"
            name="eventType"
            value={form.eventType}
            onChange={handleChange}
            required
            placeholder="e.g., Wedding, Corporate, Birthday"
            className={errors.eventType ? "border-red-500" : ""}
          />
          {errors.eventType && (
            <p className="text-sm text-red-600 mt-1">{errors.eventType}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Event Date</label>
          <Input
            type="date"
            name="eventDate"
            value={form.eventDate}
            onChange={handleChange}
            required
            className={errors.eventDate ? "border-red-500" : ""}
          />
          {errors.eventDate && (
            <p className="text-sm text-red-600 mt-1">{errors.eventDate}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Location</label>
          <Input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            required
            placeholder="e.g., Dhaka, Chittagong, Sylhet"
            className={errors.location ? "border-red-500" : ""}
          />
          {errors.location && (
            <p className="text-sm text-red-600 mt-1">{errors.location}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Number of Guests</label>
          <Input
            type="number"
            name="guests"
            value={form.guests}
            onChange={handleChange}
            required
            min="1"
            className={errors.guests ? "border-red-500" : ""}
          />
          {errors.guests && (
            <p className="text-sm text-red-600 mt-1">{errors.guests}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Special Requests</label>
          <Textarea
            name="specialRequests"
            rows={3}
            value={form.specialRequests}
            onChange={handleChange}
            placeholder="e.g., Vegetarian food, extra seating, etc."
            className={}
          />
          {errors.specialRequests && (
            <p className="text-sm text-red-600 mt-1">{errors.specialRequests}</p>
          )}
        </div>

        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? "Submitting..." : "Request Booking"}
        </Button>
      </form>

      {/* Estimate display after submit */}
      {showEstimate && (
        <div className="mt-4 p-4 rounded-lg bg-primary/10 border border-primary/20">
          <h3 className="font-medium text-primary mb-2">Price Estimate</h3>
          <p className="text-lg font-bold">
            <StatusBadge status="Pending" />
            { " Your total will be calculated as: " }
            <span className="font-medium">{form.guests} × price per person = </span>
            <span className="text-primary">{ /* Will be filled in after server responds */ }</span>
          </p>
          <p className="text-sm text-muted-foreground">
            The final amount will be confirmed by the server after booking creation.
          </p>
        </div>
      )}
    </div>
  );
};