"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("ChefKit UI error:", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-[#fefdf9] flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-3xl bg-white border border-[#171717]/10 shadow-xl p-8 text-center space-y-5">
        <div className="text-5xl">🔥</div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-[#171717]">
            Something sizzled unexpectedly
          </h1>
          <p className="text-sm text-[#171717]/65">
            {error.message || "An unexpected error occurred in the kitchen."}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button
            onClick={reset}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white text-sm font-semibold shadow-md hover:opacity-95 transition"
          >
            ↻ Try Again
          </button>
          <Link
            href="/"
            className="px-6 py-3 rounded-full border border-[#171717]/15 text-sm font-semibold text-[#171717] hover:border-[#fe4c5a] hover:text-[#fe4c5a] transition"
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
