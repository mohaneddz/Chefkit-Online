"use client";

import { useEffect, useState } from "react";
import { LangCode, Recipe, getRecipeImage } from "@/lib/chefkit-api";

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
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>(
    {}
  );
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // Reset modal state & lock body scroll when recipe changes
  useEffect(() => {
    if (!recipe) return;
    setChecked({});
    setCompletedSteps({});
    const defaultMins = recipe.cookTime || recipe.prepTime || 15;
    setTimerSeconds(defaultMins * 60);
    setTimerRunning(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [recipe, onClose]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning || timerSeconds <= 0) return;
    const id = setInterval(() => {
      setTimerSeconds((s) => {
        if (s <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, timerSeconds]);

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
  const checkedCount = Object.values(checked).filter(Boolean).length;
  const totalIngs = recipe.ingredients.length;
  const prepPct = totalIngs > 0 ? Math.round((checkedCount / totalIngs) * 100) : 0;

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      {/* Outer rounded shell clips scrollbar cleanly inside border-radius */}
      <div
        dir={lang === "ar" ? "rtl" : "ltr"}
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border border-[#171717]/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header Image (never scrolls out of rounded top corners) */}
        <div className="relative h-52 sm:h-60 shrink-0 bg-gradient-to-br from-[#fe4c5a]/20 to-[#ff914c]/20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getRecipeImage(recipe)}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(recipe)}
              className={`px-3.5 py-2 rounded-full text-sm font-semibold backdrop-blur-md transition shadow ${
                recipe.isFavorite
                  ? "bg-[#fe4c5a] text-white"
                  : "bg-white/90 text-[#171717] hover:bg-white"
              }`}
            >
              {recipe.isFavorite ? "❤️ Saved" : "🤍 Save"}
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#171717] flex items-center justify-center font-bold shadow transition"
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

        {/* Inner Scrollable Content — scrollbar stays strictly inside container */}
        <div className="flex-1 overflow-y-auto chefkit-scroll p-6 space-y-6">
          {/* Interactive Cooking Timer Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-[#fe4c5a]/8 to-[#ff914c]/8 border border-[#fe4c5a]/20">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">⏲️</span>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-[#171717]/55">
                  Cook Timer
                </div>
                <div className="text-lg font-bold font-mono text-[#171717]">
                  {formatTimer(timerSeconds)}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white text-xs font-semibold shadow-sm hover:opacity-95 transition"
              >
                {timerRunning ? "⏸ Pause" : "▶ Start"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSeconds((recipe.cookTime || recipe.prepTime || 15) * 60);
                }}
                className="px-3 py-1.5 rounded-full bg-white border border-[#171717]/15 text-xs font-semibold text-[#171717]/75 hover:border-[#fe4c5a] transition"
              >
                ↺ Reset
              </button>
            </div>
          </div>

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

          {totalIngs > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base font-bold text-[#171717]">
                  Ingredients ({checkedCount}/{totalIngs})
                </h3>
                <span className="text-xs font-semibold text-[#fe4c5a]">
                  {prepPct}% prepped
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#171717]/10 overflow-hidden mb-3">
                <div
                  className="h-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] transition-all duration-300"
                  style={{ width: `${prepPct}%` }}
                />
              </div>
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
                Instructions (tap a step to mark done)
              </h3>
              <ol className="space-y-2.5">
                {instructions.map((step, i) => {
                  const done = Boolean(completedSteps[i]);
                  return (
                    <li
                      key={i}
                      onClick={() =>
                        setCompletedSteps((prev) => ({ ...prev, [i]: !prev[i] }))
                      }
                      role="button"
                      className={`flex gap-3 p-3.5 rounded-2xl border transition ${
                        done
                          ? "bg-emerald-50/70 border-emerald-200 opacity-75"
                          : "bg-[#fefdf9] border-[#171717]/10 hover:border-[#fe4c5a]/40"
                      }`}
                    >
                      <span
                        className={`shrink-0 w-7 h-7 rounded-full text-white text-xs font-bold flex items-center justify-center ${
                          done
                            ? "bg-emerald-500"
                            : "bg-gradient-to-r from-[#fe4c5a] to-[#ff914c]"
                        }`}
                      >
                        {done ? "✓" : i + 1}
                      </span>
                      <p
                        className={`text-sm leading-relaxed ${
                          done
                            ? "line-through text-[#171717]/50"
                            : "text-[#171717]/85"
                        }`}
                      >
                        {step}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
