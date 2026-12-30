"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { INGREDIENTS_CATALOG, IngredientItem } from "@/data/webApp/ingredients";
import {
  AuthSession,
  LangCode,
  Recipe,
  fetchFavorites,
  fetchSeasonalRecipes,
  fetchTrendingRecipes,
  generateAiRecipes,
  getRecipeImage,
  searchRecipesByIngredients,
  toggleFavoriteRecipe,
} from "@/lib/chefkit-api";
import AuthModal from "@/components/webapp/AuthModal";
import RecipeModal from "@/components/webapp/RecipeModal";

const SESSION_KEY = "chefkit_web_session";
const PANTRY_KEY = "chefkit_web_pantry";
const LOCAL_FAVS_KEY = "chefkit_web_local_favs";

const TIME_OPTIONS = [
  { label: "15 min", value: "15:00" },
  { label: "30 min", value: "30:00" },
  { label: "45 min", value: "45:00" },
  { label: "60 min", value: "60:00" },
  { label: "Any time", value: "120:00" },
];

const PANTRY_PRESETS = [
  {
    label: "🍳 Quick Breakfast",
    items: ["Eggs", "Milk", "Butter", "Salt", "Black Pepper", "Bread"],
  },
  {
    label: "🍗 Savory Dinner",
    items: ["Chicken Breast", "Garlic", "Onion", "Olive Oil", "Tomato", "Salt"],
  },
  {
    label: "🍪 Sweet Baking",
    items: ["Eggs", "All-Purpose Flour", "Sugar", "Baking Powder", "Milk", "Butter"],
  },
  {
    label: "🐟 Seafood Night",
    items: ["Salmon Fillet", "Lemon", "Olive Oil", "Garlic", "Salt", "Black Pepper"],
  },
];

type Tab = "pantry" | "discover" | "favorites";

export default function ChefKitWebApp() {
  const [tab, setTab] = useState<Tab>("pantry");
  const [lang, setLang] = useState<LangCode>("en");

  // Auth
  const [session, setSession] = useState<AuthSession | null>(null);
  const [authOpen, setAuthOpen] = useState(false);

  // Pantry
  const [pantry, setPantry] = useState<string[]>([
    "Eggs",
    "Tomato",
    "Onion",
    "Garlic",
  ]);
  const [customIng, setCustomIng] = useState("");
  const [ingSearch, setIngSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // AI & Search Results
  const [maxTime, setMaxTime] = useState("30:00");
  const [aiResults, setAiResults] = useState<Recipe[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMode, setAiMode] = useState<"ai" | "match" | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [queryStats, setQueryStats] = useState<{ count: number; ms: number } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  // Discover
  const [trending, setTrending] = useState<Recipe[]>([]);
  const [seasonal, setSeasonal] = useState<Recipe[]>([]);
  const [discoverLoading, setDiscoverLoading] = useState(false);
  const [discoverError, setDiscoverError] = useState<string | null>(null);
  const [discoverQuery, setDiscoverQuery] = useState("");

  // Favorites
  const [favorites, setFavorites] = useState<Recipe[]>([]);
  const [favLoading, setFavLoading] = useState(false);

  // Selected Recipe Modal
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const savedSession = localStorage.getItem(SESSION_KEY);
      if (savedSession) setSession(JSON.parse(savedSession));
      const savedPantry = localStorage.getItem(PANTRY_KEY);
      if (savedPantry) setPantry(JSON.parse(savedPantry));
      const savedLocalFavs = localStorage.getItem(LOCAL_FAVS_KEY);
      if (savedLocalFavs && !savedSession) {
        setFavorites(JSON.parse(savedLocalFavs));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PANTRY_KEY, JSON.stringify(pantry));
    } catch {
      // ignore
    }
  }, [pantry]);

  // Load synced favorites when logged in
  useEffect(() => {
    if (!session?.accessToken) return;
    setFavLoading(true);
    fetchFavorites(session.accessToken)
      .then((favs) => setFavorites(favs))
      .catch(() => {})
      .finally(() => setFavLoading(false));
  }, [session?.accessToken]);

  // Load discover when switching to Discover tab
  useEffect(() => {
    if (tab !== "discover" || trending.length > 0 || discoverLoading) return;
    loadDiscover();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const loadDiscover = async () => {
    setDiscoverLoading(true);
    setDiscoverError(null);
    try {
      const [t, s] = await Promise.all([
        fetchTrendingRecipes(session?.accessToken),
        fetchSeasonalRecipes(session?.accessToken),
      ]);
      setTrending(t);
      setSeasonal(s);
    } catch (err) {
      setDiscoverError(
        err instanceof Error
          ? err.message
          : "Could not reach ChefKit server (it may be waking up — try again!)."
      );
    } finally {
      setDiscoverLoading(false);
    }
  };

  const handleLoginSuccess = (newSession: AuthSession) => {
    setSession(newSession);
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(newSession));
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setSession(null);
    setFavorites([]);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    for (const item of INGREDIENTS_CATALOG) {
      if (item.type_en) set.add(item.type_en);
    }
    return Array.from(set);
  }, []);

  const getIngName = (item: IngredientItem) =>
    lang === "ar" ? item.name_ar : lang === "fr" ? item.name_fr : item.name_en;

  const filteredCatalog = useMemo(() => {
    const q = ingSearch.trim().toLowerCase();
    return INGREDIENTS_CATALOG.filter((item) => {
      if (selectedCategory !== "All" && item.type_en !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name_en.toLowerCase().includes(q) ||
        item.name_fr.toLowerCase().includes(q) ||
        item.name_ar.includes(q)
      );
    });
  }, [ingSearch, selectedCategory]);

  const toggleIngredient = (key: string) => {
    setPantry((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const addCustomIngredient = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customIng.trim();
    if (!trimmed) return;
    if (!pantry.includes(trimmed)) {
      setPantry((prev) => [...prev, trimmed]);
    }
    setCustomIng("");
  };

  const handleCookWithAi = async () => {
    if (pantry.length === 0) {
      setAiError("Add at least 1 ingredient to your pantry first!");
      return;
    }
    setAiLoading(true);
    setAiError(null);
    setAiMode("ai");
    const t0 = performance.now();
    try {
      const recipes = await generateAiRecipes({
        ingredients: pantry,
        maxTime,
        lang,
        token: session?.accessToken,
      });
      setAiResults(recipes);
      setQueryStats({ count: recipes.length, ms: Math.max(1, Math.round(performance.now() - t0)) });
      if (recipes.length === 0) {
        setAiError("No recipes returned — try adding a few more ingredients!");
      }
    } catch (err) {
      setAiError(
        err instanceof Error
          ? `${err.message} (Tip: Render free tier can take ~30s to wake up on first request — click again!)`
          : "AI Cook failed"
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleMatchRecipes = async () => {
    if (pantry.length === 0) {
      setAiError("Add at least 1 ingredient to your pantry first!");
      return;
    }
    setAiLoading(true);
    setAiError(null);
    setAiMode("match");
    const t0 = performance.now();
    try {
      const recipes = await searchRecipesByIngredients(
        pantry,
        session?.accessToken
      );
      setAiResults(recipes);
      setQueryStats({ count: recipes.length, ms: Math.max(1, Math.round(performance.now() - t0)) });
      if (recipes.length === 0) {
        setAiError("No exact matches found — try 'Cook with AI' instead!");
      }
    } catch (err) {
      setAiError(
        err instanceof Error ? err.message : "Ingredient search failed"
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleToggleFavorite = async (recipe: Recipe) => {
    const nextFav = !recipe.isFavorite;

    const updateList = (list: Recipe[]) =>
      list.map((r) => (r.id === recipe.id ? { ...r, isFavorite: nextFav } : r));

    setAiResults(updateList);
    setTrending(updateList);
    setSeasonal(updateList);
    if (activeRecipe?.id === recipe.id) {
      setActiveRecipe({ ...recipe, isFavorite: nextFav });
    }

    if (nextFav) {
      showToast(`❤️ Saved "${recipe.name}"`);
      setFavorites((prev) =>
        prev.some((r) => r.id === recipe.id)
          ? prev
          : [{ ...recipe, isFavorite: true }, ...prev]
      );
    } else {
      showToast(`Removed "${recipe.name}"`);
      setFavorites((prev) => prev.filter((r) => r.id !== recipe.id));
    }

    if (session?.accessToken) {
      try {
        await toggleFavoriteRecipe(recipe.id, session.accessToken);
      } catch {
        // optimistic update kept
      }
    } else {
      try {
        const updated = nextFav
          ? [{ ...recipe, isFavorite: true }, ...favorites.filter((r) => r.id !== recipe.id)]
          : favorites.filter((r) => r.id !== recipe.id);
        localStorage.setItem(LOCAL_FAVS_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
    }
  };

  const getRecipeTitle = (r: Recipe) =>
    lang === "ar" && r.titleAr
      ? r.titleAr
      : lang === "fr" && r.titleFr
        ? r.titleFr
        : r.name;

  const filterDiscover = (list: Recipe[]) => {
    const q = discoverQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q))
    );
  };

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-[#fefdf9] text-[#171717]"
    >
      {/* Top App Bar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-[#171717]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/logo.webp" alt="ChefKit" width={34} height={34} />
              <span className="text-lg font-bold">
                Chef<span className="gradient-text">Kit</span>
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#fe4c5a]/10 text-[#fe4c5a] text-xs font-semibold">
              Web App
            </span>
          </div>

          {/* Center Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-[#171717]/5 p-1 rounded-full">
            {(
              [
                { id: "pantry", label: "🥕 Pantry & AI" },
                { id: "discover", label: "🔥 Discover" },
                {
                  id: "favorites",
                  label: `❤️ Saved${favorites.length ? ` (${favorites.length})` : ""}`,
                },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
                  tab === t.id
                    ? "bg-white text-[#171717] shadow-sm"
                    : "text-[#171717]/65 hover:text-[#171717]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <div className="flex items-center rounded-full border border-[#171717]/15 p-0.5 text-xs font-semibold">
              {(["en", "fr", "ar"] as LangCode[]).map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 rounded-full uppercase transition ${
                    lang === code
                      ? "bg-[#171717] text-white"
                      : "text-[#171717]/60 hover:text-[#171717]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {session ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-xs font-semibold text-[#171717]/75 max-w-[120px] truncate">
                  {session.user.fullName}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-full border border-[#171717]/15 text-xs font-semibold hover:border-[#fe4c5a] hover:text-[#fe4c5a] transition"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white text-xs sm:text-sm font-semibold shadow-md hover:opacity-95 transition"
              >
                Sign In
              </button>
            )}
          </div>
        </div>

        {/* Mobile Tabs */}
        <div className="md:hidden flex border-t border-[#171717]/10 bg-white">
          {(
            [
              { id: "pantry", label: "🥕 Pantry & AI" },
              { id: "discover", label: "🔥 Discover" },
              { id: "favorites", label: `❤️ Saved (${favorites.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 py-2.5 text-xs font-semibold border-b-2 transition ${
                tab === t.id
                  ? "border-[#fe4c5a] text-[#fe4c5a]"
                  : "border-transparent text-[#171717]/60"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TAB 1: PANTRY & AI CHEF */}
        {tab === "pantry" && (
          <div className="space-y-8">
            {/* Pantry & AI Cook Card */}
            <section className="rounded-3xl bg-white border border-[#171717]/10 shadow-sm p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold">
                    What&apos;s in your{" "}
                    <span className="gradient-text">kitchen</span>?
                  </h1>
                  <p className="text-sm text-[#171717]/60 mt-1">
                    Pick your ingredients below, choose your max time, and let
                    ChefKit AI whip up recipes!
                  </p>
                </div>
                {pantry.length > 0 && (
                  <button
                    onClick={() => setPantry([])}
                    className="self-start sm:self-auto text-xs font-semibold text-[#171717]/50 hover:text-[#fe4c5a] transition"
                  >
                    Clear Pantry ({pantry.length})
                  </button>
                )}
              </div>

              {/* Selected Pantry Chips */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#171717]/50">
                  Quick Presets:
                </span>
                {PANTRY_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setPantry(preset.items);
                      showToast(`Loaded ${preset.label} (${preset.items.length} items)`);
                    }}
                    className="px-3 py-1 rounded-full bg-[#171717]/5 hover:bg-[#fe4c5a]/10 hover:text-[#fe4c5a] text-xs font-semibold text-[#171717]/75 transition"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 min-h-[40px] p-3 rounded-2xl bg-[#fefdf9] border border-dashed border-[#171717]/15">
                {pantry.length === 0 ? (
                  <span className="text-sm text-[#171717]/40 self-center">
                    Your pantry is empty — tap ingredients below or type a
                    custom one!
                  </span>
                ) : (
                  pantry.map((key) => {
                    const match = INGREDIENTS_CATALOG.find((i) => i.key === key);
                    const label = match ? getIngName(match) : key;
                    return (
                      <button
                        key={key}
                        onClick={() => toggleIngredient(key)}
                        className="inline-flex items-center gap-2 pl-2 pr-3 py-1 rounded-full bg-gradient-to-r from-[#fe4c5a]/10 to-[#ff914c]/10 border border-[#fe4c5a]/30 text-sm font-medium text-[#171717] hover:bg-[#fe4c5a]/20 transition"
                      >
                        {match?.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={match.image}
                            alt={label}
                            className="w-5 h-5 object-contain rounded-full"
                          />
                        )}
                        <span>{label}</span>
                        <span className="text-xs text-[#fe4c5a] font-bold">
                          ✕
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Custom Ingredient + Time + Action Buttons */}
              <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
                <form
                  onSubmit={addCustomIngredient}
                  className="flex gap-2 flex-1 max-w-md"
                >
                  <input
                    type="text"
                    value={customIng}
                    onChange={(e) => setCustomIng(e.target.value)}
                    placeholder="Add custom ingredient (e.g. Harissa)..."
                    className="flex-1 rounded-xl border border-[#171717]/15 px-3.5 py-2 text-sm focus:outline-none focus:border-[#fe4c5a]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#171717] text-white text-sm font-semibold hover:bg-[#171717]/85 transition"
                  >
                    + Add
                  </button>
                </form>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={maxTime}
                    onChange={(e) => setMaxTime(e.target.value)}
                    className="rounded-xl border border-[#171717]/15 px-3 py-2.5 text-sm font-medium bg-white focus:outline-none focus:border-[#fe4c5a]"
                  >
                    {TIME_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        ⏱ {opt.label}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={handleMatchRecipes}
                    disabled={aiLoading || pantry.length === 0}
                    className="px-5 py-2.5 rounded-xl border-2 border-[#171717]/15 font-semibold text-sm hover:border-[#fe4c5a] hover:text-[#fe4c5a] transition disabled:opacity-50"
                  >
                    🔍 Match Recipes
                  </button>

                  <button
                    onClick={handleCookWithAi}
                    disabled={aiLoading || pantry.length === 0}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-semibold text-sm shadow-lg hover:opacity-95 transition disabled:opacity-50"
                  >
                    {aiLoading && aiMode === "ai"
                      ? "✨ Cooking with AI..."
                      : "✨ Cook with AI"}
                  </button>
                </div>
              </div>

              {aiError && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                  {aiError}
                </div>
              )}
            </section>

            {/* AI / Match Results */}
            {(aiLoading || aiResults.length > 0) && (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl font-bold">
                    {aiMode === "ai"
                      ? "✨ AI Chef Recommendations"
                      : "🔍 Matching Recipes"}
                  </h2>
                  {aiLoading ? (
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fe4c5a]/10 text-[#fe4c5a] text-xs font-semibold animate-pulse">
                      ⚡ Searching 40,000 recipes · {pantry.length} pantry items…
                    </span>
                  ) : (
                    queryStats && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                        ✓ {queryStats.count} recipes · {queryStats.ms}ms
                      </span>
                    )
                  )}
                </div>

                {aiLoading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="rounded-3xl bg-white border border-[#171717]/10 overflow-hidden"
                      >
                        <div className="h-44 bg-[#171717]/8 animate-pulse" />
                        <div className="p-5 space-y-3">
                          <div className="h-5 w-3/4 rounded-lg bg-[#171717]/10 animate-pulse" />
                          <div className="h-3 w-full rounded bg-[#171717]/8 animate-pulse" />
                          <div className="h-3 w-2/3 rounded bg-[#171717]/8 animate-pulse" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {aiResults.map((recipe) => (
                      <RecipeCard
                        key={recipe.id}
                        recipe={recipe}
                        title={getRecipeTitle(recipe)}
                        onOpen={() => setActiveRecipe(recipe)}
                        onToggleFavorite={() => handleToggleFavorite(recipe)}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Ingredient Catalog */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-xl font-bold">
                  Browse Ingredients ({INGREDIENTS_CATALOG.length})
                </h2>
                <input
                  type="search"
                  value={ingSearch}
                  onChange={(e) => setIngSearch(e.target.value)}
                  placeholder="Search ingredients (EN / FR / AR)..."
                  className="w-full sm:w-72 rounded-xl border border-[#171717]/15 px-4 py-2 text-sm bg-white focus:outline-none focus:border-[#fe4c5a]"
                />
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                      selectedCategory === cat
                        ? "bg-[#171717] text-white"
                        : "bg-white border border-[#171717]/15 text-[#171717]/70 hover:border-[#fe4c5a]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                {filteredCatalog.map((item) => {
                  const selected = pantry.includes(item.key);
                  return (
                    <button
                      key={item.key}
                      onClick={() => toggleIngredient(item.key)}
                      className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between gap-2 hover:-translate-y-0.5 hover:shadow-md ${
                        selected
                          ? "bg-gradient-to-br from-[#fe4c5a]/10 to-[#ff914c]/10 border-[#fe4c5a] shadow-sm"
                          : "bg-white border-[#171717]/10 hover:border-[#fe4c5a]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold text-[#171717]/45 truncate">
                          {lang === "ar"
                            ? item.type_ar
                            : lang === "fr"
                              ? item.type_fr
                              : item.type_en}
                        </span>
                        <span className="text-xs font-bold text-[#fe4c5a]">
                          {selected ? "✓" : "+"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={getIngName(item)}
                          loading="lazy"
                          className="w-10 h-10 object-contain shrink-0 drop-shadow-sm"
                        />
                        <span className="text-sm font-semibold text-[#171717] line-clamp-2 leading-tight">
                          {getIngName(item)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: DISCOVER */}
        {tab === "discover" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">
                  Discover <span className="gradient-text">Recipes</span>
                </h1>
                <p className="text-sm text-[#171717]/60 mt-1">
                  Live trending and seasonal recipes from the ChefKit community.
                </p>
              </div>
              <div className="flex gap-2">
                <input
                  type="search"
                  value={discoverQuery}
                  onChange={(e) => setDiscoverQuery(e.target.value)}
                  placeholder="Filter recipes..."
                  className="w-full sm:w-64 rounded-xl border border-[#171717]/15 px-4 py-2 text-sm bg-white focus:outline-none focus:border-[#fe4c5a]"
                />
                <button
                  onClick={loadDiscover}
                  className="px-4 py-2 rounded-xl border border-[#171717]/15 text-sm font-semibold hover:border-[#fe4c5a]"
                >
                  ↻
                </button>
              </div>
            </div>

            {discoverError && (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-center justify-between gap-4">
                <span className="text-sm text-amber-800">{discoverError}</span>
                <button
                  onClick={loadDiscover}
                  className="px-4 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-semibold shrink-0"
                >
                  Retry
                </button>
              </div>
            )}

            {discoverLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="h-72 rounded-3xl bg-[#171717]/5 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <>
                {filterDiscover(trending).length > 0 && (
                  <section className="space-y-4">
                    <h2 className="text-xl font-bold">🔥 Trending Now</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {filterDiscover(trending).map((recipe) => (
                        <RecipeCard
                          key={recipe.id}
                          recipe={recipe}
                          title={getRecipeTitle(recipe)}
                          onOpen={() => setActiveRecipe(recipe)}
                          onToggleFavorite={() => handleToggleFavorite(recipe)}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {filterDiscover(seasonal).length > 0 && (
                  <section className="space-y-4">
                    <h2 className="text-xl font-bold">🌿 Seasonal Picks</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {filterDiscover(seasonal).map((recipe) => (
                        <RecipeCard
                          key={recipe.id}
                          recipe={recipe}
                          title={getRecipeTitle(recipe)}
                          onOpen={() => setActiveRecipe(recipe)}
                          onToggleFavorite={() => handleToggleFavorite(recipe)}
                        />
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </div>
        )}

        {/* TAB 3: FAVORITES */}
        {tab === "favorites" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">
                  Saved <span className="gradient-text">Favorites</span>
                </h1>
                <p className="text-sm text-[#171717]/60 mt-1">
                  {session
                    ? `Synced with your ChefKit mobile account (${session.user.email}).`
                    : "Browsing as guest — sign in to sync favorites with your mobile app!"}
                </p>
              </div>
              {!session && (
                <button
                  onClick={() => setAuthOpen(true)}
                  className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white text-sm font-semibold shadow-md"
                >
                  Sign In to Sync
                </button>
              )}
            </div>

            {favLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-72 rounded-3xl bg-[#171717]/5 animate-pulse"
                  />
                ))}
              </div>
            ) : favorites.length === 0 ? (
              <div className="rounded-3xl bg-white border border-[#171717]/10 p-12 text-center space-y-3">
                <div className="text-5xl">🤍</div>
                <h3 className="text-lg font-bold">No saved recipes yet</h3>
                <p className="text-sm text-[#171717]/60 max-w-md mx-auto">
                  Tap the heart on any AI-generated or trending recipe to save
                  it here.
                </p>
                <button
                  onClick={() => setTab("pantry")}
                  className="mt-2 px-5 py-2.5 rounded-full bg-[#171717] text-white text-sm font-semibold"
                >
                  Go to Pantry & AI Chef
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {favorites.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    title={getRecipeTitle(recipe)}
                    onOpen={() => setActiveRecipe(recipe)}
                    onToggleFavorite={() => handleToggleFavorite(recipe)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleLoginSuccess}
      />

      <RecipeModal
        key={activeRecipe?.id}
        recipe={activeRecipe}
        lang={lang}
        onClose={() => setActiveRecipe(null)}
        onToggleFavorite={handleToggleFavorite}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-full bg-[#171717] text-white text-xs sm:text-sm font-semibold shadow-xl animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  );
}

function RecipeCard({
  recipe,
  title,
  onOpen,
  onToggleFavorite,
}: {
  recipe: Recipe;
  title: string;
  onOpen: () => void;
  onToggleFavorite: () => void;
}) {
  const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);

  return (
    <div
      onClick={onOpen}
      className="group cursor-pointer rounded-3xl bg-white border border-[#171717]/10 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="relative h-44 bg-gradient-to-br from-[#fe4c5a]/15 to-[#ff914c]/15 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getRecipeImage(recipe)}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {recipe.matchScore !== undefined && recipe.matchScore > 0 && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#fe4c5a] text-xs font-bold shadow">
            🎯 {recipe.matchScore}% match
          </span>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-base transition hover:scale-110"
          aria-label="Toggle favorite"
        >
          {recipe.isFavorite ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="font-bold text-base text-[#171717] group-hover:text-[#fe4c5a] transition line-clamp-2">
            {title}
          </h3>
          {recipe.description && (
            <p className="text-xs text-[#171717]/60 mt-1.5 line-clamp-2">
              {recipe.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-[#171717]/60 pt-2 border-t border-[#171717]/5">
          <span>{totalTime > 0 ? `⏱ ${totalTime} min` : "⚡ Quick"}</span>
          <span>
            {recipe.ingredients.length > 0
              ? `🥗 ${recipe.ingredients.length} ingredients`
              : "View recipe →"}
          </span>
        </div>
      </div>
    </div>
  );
}
