"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RecipeModal from "@/components/webapp/RecipeModal";
import { LOCAL_RECIPES } from "@/data/recipes";
import { Recipe, getRecipeImage } from "@/lib/chefkit-api";

const FILTER_PILLS = [
  "All",
  "Quick (<35m)",
  "Vegetarian",
  "Vegan",
  "Gluten-Free",
  "Dairy-Free",
  "Mediterranean",
  "Asian",
  "French",
  "American",
];

export default function RecipesPage() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(12);
  const [favIds, setFavIds] = useState<Record<string, boolean>>({});
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LOCAL_RECIPES.filter((r) => {
      if (activeFilter === "Quick (<35m)") {
        if ((r.prepTime || 0) + (r.cookTime || 0) > 35) return false;
      } else if (activeFilter !== "All") {
        if (
          !r.tags.some(
            (t) => t.toLowerCase() === activeFilter.toLowerCase()
          )
        ) {
          return false;
        }
      }
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.ingredients.some((i) => i.toLowerCase().includes(q)) ||
        r.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, activeFilter]);

  const displayed = filtered.slice(0, visibleCount);

  const toggleFav = (recipe: Recipe) => {
    setFavIds((prev) => ({ ...prev, [recipe.id]: !prev[recipe.id] }));
    if (activeRecipe?.id === recipe.id) {
      setActiveRecipe({ ...recipe, isFavorite: !favIds[recipe.id] });
    }
  };

  return (
    <main className="min-h-screen bg-[#fefdf9]">
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff914c]/10 text-[#ff914c] text-sm font-semibold mb-5">
              <span>🍽️</span>
              <span>{LOCAL_RECIPES.length} Curated Recipes</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#171717] mb-4">
              Discover <span className="gradient-text">Amazing</span> Recipes
            </h1>
            <p className="text-base sm:text-lg text-[#171717]/60 max-w-2xl mx-auto">
              Search by dish, ingredient, or dietary tag — or jump into the live
              AI Pantry to match what you already have!
            </p>
          </div>

          {/* Search + Live App CTA */}
          <div className="max-w-2xl mx-auto mb-8 flex flex-col sm:flex-row gap-3">
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(12);
              }}
              placeholder="Search recipes, ingredients, or cuisines (e.g. salmon, garlic, cookies)..."
              className="flex-1 rounded-full border border-[#171717]/15 bg-white px-5 py-3.5 text-sm shadow-sm focus:outline-none focus:border-[#fe4c5a] transition"
            />
            <Link
              href="/app"
              className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-semibold text-sm shadow-md hover:opacity-95 transition text-center shrink-0"
            >
              ✨ Match My Pantry
            </Link>
          </div>

          {/* Working Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {FILTER_PILLS.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveFilter(category);
                  setVisibleCount(12);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === category
                    ? "bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white shadow-md"
                    : "bg-white border border-[#171717]/10 text-[#171717]/70 hover:border-[#fe4c5a] hover:text-[#fe4c5a]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className="text-center text-xs font-semibold text-[#171717]/50 mb-8">
            Showing {displayed.length} of {filtered.length} recipes
          </div>

          {/* Recipe Grid */}
          {displayed.length === 0 ? (
            <div className="max-w-md mx-auto text-center rounded-3xl bg-white border border-[#171717]/10 p-10 space-y-3">
              <div className="text-4xl">🔍</div>
              <h3 className="text-lg font-bold text-[#171717]">
                No matching recipes
              </h3>
              <p className="text-sm text-[#171717]/60">
                Try clearing your search or switching dietary filters.
              </p>
              <button
                onClick={() => {
                  setQuery("");
                  setActiveFilter("All");
                }}
                className="px-5 py-2 rounded-full bg-[#171717] text-white text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayed.map((recipe) => {
                const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);
                const isFav = Boolean(favIds[recipe.id]);
                return (
                  <div
                    key={recipe.id}
                    onClick={() =>
                      setActiveRecipe({ ...recipe, isFavorite: isFav })
                    }
                    role="button"
                    className="group bg-white rounded-3xl overflow-hidden border border-[#171717]/10 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
                  >
                    <div className="relative h-52 overflow-hidden bg-gradient-to-br from-[#fe4c5a]/15 to-[#ff914c]/15">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getRecipeImage(recipe)}
                        alt={recipe.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {recipe.tags[0] && (
                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 text-[#171717] text-xs font-semibold backdrop-blur-sm">
                          {recipe.tags[0]}
                        </span>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFav(recipe);
                        }}
                        className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-sm transition hover:scale-110"
                        aria-label="Toggle favorite"
                      >
                        {isFav ? "❤️" : "🤍"}
                      </button>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-[#171717] group-hover:text-[#fe4c5a] transition line-clamp-2">
                          {recipe.name}
                        </h3>
                        {recipe.description && (
                          <p className="text-xs text-[#171717]/60 mt-1.5 line-clamp-2">
                            {recipe.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-xs text-[#171717]/60 pt-3 border-t border-[#171717]/5">
                        <span>⏱ {totalTime} min</span>
                        <span>🥗 {recipe.ingredients.length} ingredients</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Load More */}
          {visibleCount < filtered.length && (
            <div className="text-center mt-10">
              <button
                onClick={() => setVisibleCount((c) => c + 12)}
                className="px-8 py-3.5 rounded-full bg-white border-2 border-[#171717]/15 text-[#171717] font-semibold text-sm hover:border-[#fe4c5a] hover:text-[#fe4c5a] transition shadow-sm"
              >
                Load More Recipes ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      </section>

      <RecipeModal
        recipe={activeRecipe}
        lang="en"
        onClose={() => setActiveRecipe(null)}
        onToggleFavorite={toggleFav}
      />

      <Footer />
    </main>
  );
}
