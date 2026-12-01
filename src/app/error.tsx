"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-[60vh] grid place-items-center text-center px-4">
      <div>
        <h1 className="text-3xl font-extrabold">Something went wrong</h1>
        <p className="mt-2" style={{ color: "var(--mu)" }}>Please try again. If it keeps happening, check your internet connection.</p>
        <button className="btn mt-5" onClick={reset}>Try again</button>
      </div>
    </div>
  );
}
