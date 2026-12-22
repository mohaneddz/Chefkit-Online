"use client";

import { useState } from "react";
import { LangCode, Recipe } from "@/lib/chefkit-api";

interface RecipeModalProps {
  recipe: Recipe | null;
  lang: LangCode;
  onClose: () => void;
  onToggleFavorite: (recipe: Recipe) => void;
}

export default function RecipeModal({
  recipe,
  lang,
  onClose,
  onToggleFavorite,
}: RecipeModalProps) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  if (!recipe) return null;

  const title =
    lang === "ar" && recipe.titleAr
      ? recipe.titleAr
      : lang === "fr" && recipe.titleFr
        ? recipe.titleFr
        : recipe.name;

  const instructions =
    lang === "ar" && recipe.instructionsAr?.length
      ? recipe.instructionsAr
      : lang === "fr" && recipe.instructionsFr?.length
        ? recipe.instructionsFr
        : recipe.instructions;

  const tags =
    lang === "ar" && recipe.tagsAr?.length
      ? recipe.tagsAr
      : lang === "fr" && recipe.tagsFr?.length
        ? recipe.tagsFr
        : recipe.tags;

  const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        dir={lang === "ar" ? "rtl" : "ltr"}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#171717]/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header image */}
        <div className="relative h-56 sm:h-64 bg-gradient-to-br from-[#fe4c5a]/20 to-[#ff914c]/20">
          {recipe.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={recipe.imageUrl}
              alt={title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">
              🍳
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(recipe)}
              className={`px-3.5 py-2 rounded-full text-sm font-semibold backdrop-blur-md transition ${
                recipe.isFavorite
                  ? "bg-[#fe4c5a] text-white"
                  : "bg-white/90 text-[#171717] hover:bg-white"
              }`}
            >
              {recipe.isFavorite ? "❤️ Saved" : "🤍 Save"}
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#171717] flex items-center justify-center font-bold"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <h2 className="text-2xl sm:text-3xl font-bold drop-shadow">
              {title}
            </h2>
            <div className="flex flex-wrap gap-3 mt-2 text-xs sm:text-sm text-white/90">
              {totalTime > 0 && <span>⏱ {totalTime} min</span>}
              {recipe.servingsCount > 0 && (
                <span>🍽 {recipe.servingsCount} servings</span>
              )}
              {recipe.calories > 0 && <span>🔥 {recipe.calories} kcal</span>}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {recipe.description && (
            <p className="text-sm text-[#171717]/75 leading-relaxed">
              {recipe.description}
            </p>
          )}

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((t, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-[#fe4c5a]/10 text-[#fe4c5a] text-xs font-semibold"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}

          {recipe.ingredients.length > 0 && (
            <div>
              <h3 className="text-base font-bold text-[#171717] mb-3">
                Ingredients ({recipe.ingredients.length})
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i}>
                    <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#fefdf9] border border-[#171717]/10 cursor-pointer hover:border-[#fe4c5a]/40 transition">
                      <input
                        type="checkbox"
                        checked={Boolean(checked[i])}
                        onChange={() =>
                          setChecked((prev) => ({ ...prev, [i]: !prev[i] }))
                        }
                        className="mt-0.5 accent-[#fe4c5a]"
                      />
                      <span
                        className={`text-sm ${
                          checked[i]
                            ? "line-through text-[#171717]/40"
                            : "text-[#171717]/85"
                        }`}
                      >
                        {ing}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {instructions.length > 0 && (
            <div>
              <h3 className="text-base font-bold text-[#171717] mb-3">
                Instructions
              </h3>
              <ol className="space-y-3">
                {instructions.map((step, i) => (
                  <li
                    key={i}
                    className="flex gap-3 p-3.5 rounded-2xl bg-[#fefdf9] border border-[#171717]/10"
                  >
                    <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <p className="text-sm text-[#171717]/85 leading-relaxed">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
