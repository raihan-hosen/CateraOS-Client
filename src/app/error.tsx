"use client";

export default function Error({
  error,
}: {
  error: Error & { digest?: string };
}) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <h2 className="font-heading text-3xl font-semibold text-charcoal mb-4">
        Unexpected Error
      </h2>
      <p className="text-charcoal/70 mb-8 max-w-lg text-center">
        Something went wrong. Please try again later.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="mt-6 px-6 py-2.5 bg-primary text-white rounded-full text-sm hover:bg-primary/90"
      >
        Reload
      </button>
    </div>
  );
}
