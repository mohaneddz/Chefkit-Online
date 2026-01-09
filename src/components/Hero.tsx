"use client";

import Image from "next/image";
import Link from "next/link";

const floatingIngredients = [
  { src: "/ingredients/avocado.png", alt: "Avocado", className: "top-[15%] left-[5%] w-16 h-16 sm:w-24 sm:h-24 animate-float delay-100" },
  { src: "/ingredients/tomato.png", alt: "Tomato", className: "top-[25%] right-[8%] w-14 h-14 sm:w-20 sm:h-20 animate-float-delayed delay-300" },
  { src: "/ingredients/lemon.png", alt: "Lemon", className: "top-[60%] left-[3%] w-12 h-12 sm:w-18 sm:h-18 animate-float-slow delay-500" },
  { src: "/ingredients/carrot.png", alt: "Carrot", className: "bottom-[20%] right-[5%] w-14 h-14 sm:w-22 sm:h-22 animate-float delay-700" },
  { src: "/ingredients/basil.png", alt: "Basil", className: "top-[40%] left-[8%] w-10 h-10 sm:w-16 sm:h-16 animate-float-delayed delay-200" },
  { src: "/ingredients/onion.png", alt: "Onion", className: "bottom-[35%] right-[10%] w-12 h-12 sm:w-18 sm:h-18 animate-float-slow delay-400" },
  { src: "/ingredients/bell_pepper.png", alt: "Bell Pepper", className: "top-[70%] right-[15%] w-10 h-10 sm:w-14 sm:h-14 animate-float delay-600" },
  { src: "/ingredients/garlic.png", alt: "Garlic", className: "bottom-[15%] left-[10%] w-10 h-10 sm:w-14 sm:h-14 animate-float-delayed delay-800" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#fefdf9] pt-20">
      {/* Animated Gradient Mesh Background */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(at 40% 20%, hsla(355, 99%, 65%, 0.25) 0px, transparent 50%),
            radial-gradient(at 80% 0%, hsla(28, 100%, 65%, 0.2) 0px, transparent 50%),
            radial-gradient(at 0% 50%, hsla(355, 99%, 65%, 0.15) 0px, transparent 50%),
            radial-gradient(at 80% 50%, hsla(28, 100%, 65%, 0.1) 0px, transparent 50%),
            radial-gradient(at 0% 100%, hsla(355, 99%, 65%, 0.15) 0px, transparent 50%)
          `
        }}
      />

      {/* Animated Blobs */}
      <div className="absolute top-1/4 -left-32 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-[#fe4c5a]/30 to-[#ff914c]/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-[#ff914c]/30 to-[#fe4c5a]/20 rounded-full blur-3xl animate-blob delay-1000" />

      {/* Floating Ingredients */}
      {floatingIngredients.map((ingredient, index) => (
        <div
          key={index}
          className={`absolute ${ingredient.className} opacity-70 hover:opacity-100 hover:scale-125 transition-all duration-500 cursor-pointer hidden sm:block`}
        >
          <Image
            src={ingredient.src}
            alt={ingredient.alt}
            fill
            className="object-contain drop-shadow-lg"
          />
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center space-y-6 sm:space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-[#171717] animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] animate-pulse" />
            <span>AI-Powered Cooking Experience</span>
            <span className="text-lg">✨</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-slide-up">
            <span className="block text-[#171717]">Cook Like a</span>
            <span className="block gradient-text mt-2">Master Chef</span>
          </h1>

          {/* Subheadline */}
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-[#171717]/70 leading-relaxed animate-slide-up delay-200">
            Transform your kitchen into a culinary playground. Smart recipes,
            ingredient scanning, and step-by-step AI guidance — all in one app.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-slide-up delay-300">
            <Link href="/waitlist" className="group relative w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-semibold text-lg overflow-hidden shadow-xl hover:shadow-[0_0_40px_rgba(254,76,90,0.5)] transition-all duration-500 text-center">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get Started Free
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>

            <Link href="/#features" className="group w-full sm:w-auto px-8 py-4 rounded-full border-2 border-[#171717]/20 text-[#171717] font-semibold text-lg hover:border-[#fe4c5a] hover:text-[#fe4c5a] transition-all duration-300 flex items-center justify-center gap-2">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 pt-12 animate-fade-in delay-500">
            {[
              { value: "50K+", label: "Active Users" },
              { value: "10K+", label: "Recipes" },
              { value: "4.9", label: "App Rating", icon: "⭐" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text flex items-center justify-center gap-1">
                  {stat.value}
                  {stat.icon && <span className="text-xl">{stat.icon}</span>}
                </div>
                <div className="text-sm text-[#171717]/60 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-[#171717]/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-gradient-to-b from-[#fe4c5a] to-[#ff914c]" />
        </div>
      </div>
    </section>
  );
}
