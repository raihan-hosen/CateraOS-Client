"use client";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <h2 className="font-heading text-3xl font-semibold text-charcoal mb-4">
        Access Denied
      </h2>
      <p className="text-charcoal/70 mb-8 max-w-lg text-center">
        You don't have permission to view this page.
      </p>
      <button
        onClick={() => window.location.href="/login"}
        className="mt-6 px-6 py-2.5 bg-primary text-white rounded-full text-sm hover:bg-primary/90"
      >
        Go to Login
      </button>
    </div>
  );
}
