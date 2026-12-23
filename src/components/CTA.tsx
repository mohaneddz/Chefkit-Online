"use client";

import Image from "next/image";
import Link from "next/link";

const floatingElements = [
  { src: "/ingredients/honey.png", className: "top-10 left-[5%] w-12 h-12 animate-float opacity-60" },
  { src: "/ingredients/butter.png", className: "top-20 right-[10%] w-14 h-14 animate-float-delayed opacity-50" },
  { src: "/ingredients/eggs.png", className: "bottom-20 left-[8%] w-10 h-10 animate-float-slow opacity-50" },
  { src: "/ingredients/pasta.png", className: "bottom-10 right-[5%] w-12 h-12 animate-float opacity-60" },
];

export default function CTA() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden z-8">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fe4c5a] via-[#ff6b76] to-[#ff914c]" />

      {/* Animated wave pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill="white"
            fillOpacity="1"
            d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>

      {/* Floating decorative shapes */}
      <div className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-white/10 animate-blob" />
      <div className="absolute bottom-1/4 right-10 w-24 h-24 rounded-full bg-white/10 animate-blob delay-500" />
      <div className="absolute top-1/2 left-1/3 w-16 h-16 rounded-full bg-white/5 animate-float" />

      {/* Floating ingredients */}
      {floatingElements.map((el, i) => (
        <div key={i} className={`absolute ${el.className} hidden sm:block`}>
          <Image src={el.src} alt="" fill className="object-contain" />
        </div>
      ))}

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-semibold mb-8 backdrop-blur-sm">
          <span className="animate-pulse">🔥</span>
          <span>Join 50,000+ Happy Cooks</span>
        </div>

        {/* Main headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Start Cooking Smarter
          <br />
          <span className="text-white/90">Today</span>
        </h2>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-white/80 mb-10">
          Download ChefKit now and get access to 10,000+ recipes, AI-powered suggestions,
          and a community of passionate home chefs.
        </p>

        {/* App Store & Live Web App Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          {/* Try Live Web App */}
          <Link href="/app" className="group flex items-center justify-center gap-3 px-7 py-4 bg-[#171717] rounded-2xl text-white hover:bg-[#171717]/90 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 w-full sm:w-auto">
            <span className="text-2xl">✨</span>
            <div className="text-left">
              <div className="text-xs text-white/70">No install needed</div>
              <div className="text-lg font-semibold">Try Live Web App</div>
            </div>
          </Link>

          {/* App Store */}
          <Link href="/waitlist" className="group flex items-center gap-3 px-6 py-4 bg-white rounded-2xl text-[#171717] hover:bg-white/90 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 w-full sm:w-auto">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-left">
              <div className="text-xs text-[#171717]/60">Download on the</div>
              <div className="text-lg font-semibold">App Store</div>
            </div>
          </Link>

          {/* Google Play */}
          <Link href="/waitlist" className="group flex items-center gap-3 px-6 py-4 bg-white rounded-2xl text-[#171717] hover:bg-white/90 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 w-full sm:w-auto">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
            </svg>
            <div className="text-left">
              <div className="text-xs text-[#171717]/60">Get it on</div>
              <div className="text-lg font-semibold">Google Play</div>
            </div>
          </Link>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-white/60 text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" />
            </svg>
            <span>Secure & Private</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.46,13.97L5.82,21L12,17.27Z" />
            </svg>
            <span>4.9 Rating</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" />
            </svg>
            <span>50K+ Users</span>
          </div>
        </div>
      </div>

      <Image src="/footer.png" alt="Logo" width={1920} height={40} className="mb-2 " />

      {/* Bottom Wave Transition */}
      <div className="absolute bottom-0 left-0 right-0 leading-none z-20">
        <svg
          className="absolute block w-full h-[100px] sm:h-[150px] scale-y-[-1] -bottom-1 z-20"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="#fefdf9"
            className="fill-[#fefdf9]"
          ></path>
        </svg>
      </div>

    </section>
  );
}
