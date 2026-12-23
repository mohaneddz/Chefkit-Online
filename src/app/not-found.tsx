import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#fefdf9] flex flex-col">
      <Navbar />
      <section className="flex-1 flex items-center justify-center px-4 pt-28 pb-20">
        <div className="max-w-lg text-center space-y-6">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-[#fe4c5a]/15 to-[#ff914c]/15 text-5xl shadow-inner">
            🍳
          </div>
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-[#fe4c5a]/10 text-[#fe4c5a] text-xs font-bold uppercase tracking-wider">
              404 — Recipe Not Found
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#171717]">
              Oops, this dish{" "}
              <span className="gradient-text">burned in the oven</span>
            </h1>
            <p className="text-[#171717]/65 text-base">
              The page you&apos;re looking for doesn&apos;t exist or moved to a
              new kitchen counter.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/app"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-semibold shadow-lg hover:opacity-95 transition"
            >
              ✨ Open Live Web App
            </Link>
            <Link
              href="/"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full border-2 border-[#171717]/15 text-[#171717] font-semibold hover:border-[#fe4c5a] hover:text-[#fe4c5a] transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
