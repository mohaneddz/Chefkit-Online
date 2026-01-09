"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const recipes = [
  {
    id: 1,
    name: "Royal Couscous",
    image: "/recipes/couscous.avif",
    time: "45 min",
    difficulty: "Medium",
    rating: 4.9,
  },
  {
    id: 2,
    name: "Traditional Tagine",
    image: "/recipes/tagine.avif",
    time: "60 min",
    difficulty: "Easy",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Crispy Bastilla",
    image: "/recipes/bastilla.avif",
    time: "90 min",
    difficulty: "Hard",
    rating: 4.9,
  },
  {
    id: 4,
    name: "Warm Hrira Soup",
    image: "/recipes/hrira.avif",
    time: "50 min",
    difficulty: "Easy",
    rating: 4.7,
  },
  {
    id: 5,
    name: "Delicate Roqaq",
    image: "/recipes/roqaq.avif",
    time: "40 min",
    difficulty: "Medium",
    rating: 4.8,
  },
];

export default function Recipes() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="recipes" className="relative py-24 sm:py-32 bg-gradient-to-b from-[#fefdf9] via-white to-[#fefdf9] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-[#fe4c5a]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#ff914c]/10 rounded-full blur-3xl" />

      <div className="relative max-w-[100vw] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 px-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff914c]/10 text-[#ff914c] text-sm font-semibold mb-6">
            <span>🍽️</span>
            <span>Recipe Collection</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#171717] mb-6">
            Explore <span className="gradient-text">Delicious</span> Recipes
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-[#171717]/60">
            From traditional favorites to modern creations — discover recipes that will delight your taste buds.
          </p>
        </div>

        {/* Recipe Carousel */}
        <div className="relative">
          {/* Scroll buttons */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glass flex items-center justify-center text-[#171717] hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glass flex items-center justify-center text-[#171717] hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Gradient overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-40 bg-gradient-to-r from-[#fefdf9] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-40 bg-gradient-to-l from-[#fefdf9] to-transparent z-10 pointer-events-none" />

          {/* Scrollable container */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-8 px-8 sm:px-20 snap-x snap-mandatory hide-scrollbar"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            onScroll={(e) => {
              const container = e.currentTarget;
              const index = Math.round(container.scrollLeft / 340);
              setActiveIndex(index);
            }}
          >
            {recipes.map((recipe, index) => (
              <div
                key={recipe.id}
                className="group flex-shrink-0 w-72 sm:w-80 snap-center"
              >
                <div className="relative h-full bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">
                  {/* Image container */}
                  <div className="relative h-56 sm:h-64 overflow-hidden">
                    <Image
                      src={recipe.image}
                      alt={recipe.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Quick actions */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                      <button className="px-4 py-2 rounded-full bg-white/90 text-[#171717] text-sm font-medium hover:bg-white transition-colors">
                        View Recipe
                      </button>
                      <button className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-[#fe4c5a] hover:bg-white transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      </button>
                    </div>

                    {/* Difficulty badge */}
                    <div className="absolute top-4 left-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${recipe.difficulty === "Easy"
                            ? "bg-green-500/80 text-white"
                            : recipe.difficulty === "Medium"
                              ? "bg-[#ff914c]/80 text-white"
                              : "bg-[#fe4c5a]/80 text-white"
                          }`}
                      >
                        {recipe.difficulty}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg sm:text-xl font-bold text-[#171717] mb-3 group-hover:gradient-text transition-all duration-300">
                      {recipe.name}
                    </h3>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4 text-[#171717]/60">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {recipe.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-[#ff914c] font-semibold">
                        <span>⭐</span>
                        <span>{recipe.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-8">
          {recipes.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                scrollRef.current?.scrollTo({
                  left: index * 340,
                  behavior: "smooth",
                });
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${activeIndex === index
                  ? "w-8 bg-gradient-to-r from-[#fe4c5a] to-[#ff914c]"
                  : "bg-[#171717]/20 hover:bg-[#171717]/40"
                }`}
            />
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 px-4">
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-[#171717]/20 text-[#171717] font-semibold hover:border-[#fe4c5a] hover:text-[#fe4c5a] transition-all duration-300 group">
            <span>Explore All 10,000+ Recipes</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
