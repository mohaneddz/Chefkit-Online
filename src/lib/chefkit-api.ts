import { LOCAL_RECIPES } from "@/data/webApp/recipes";

export interface ChefKitUser {
  id: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  bio?: string;
}

export interface AuthSession {
  accessToken: string;
  refreshToken?: string;
  user: ChefKitUser;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  ownerId: string;
  servingsCount: number;
  prepTime: number;
  cookTime: number;
  calories: number;
  ingredients: string[];
  instructions: string[];
  tags: string[];
  isFavorite: boolean;
  titleAr?: string;
  titleFr?: string;
  tagsAr?: string[];
  tagsFr?: string[];
  instructionsAr?: string[];
  instructionsFr?: string[];
  matchScore?: number;
  matchedCount?: number;
}

export type LangCode = "en" | "fr" | "ar";

const DISH_FALLBACKS: Array<{ keywords: string[]; url: string }> = [
  {
    keywords: ["pizza", "flatbread"],
    url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80",
  },
  {
    keywords: ["salmon", "fish", "shrimp", "seafood", "tuna"],
    url: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&auto=format&fit=crop&q=80",
  },
  {
    keywords: ["cookie", "biscotti", "brownie", "macaron"],
    url: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
  },
  {
    keywords: ["cake", "pie", "tart", "muffin", "cupcake", "cobbler", "pudding", "dessert", "sweet"],
    url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80",
  },
  {
    keywords: ["chicken", "turkey", "poultry", "wings"],
    url: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&auto=format&fit=crop&q=80",
  },
  {
    keywords: ["beef", "steak", "burger", "meatball", "taco", "chili", "pork", "lamb"],
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80",
  },
  {
    keywords: ["pasta", "spaghetti", "lasagna", "noodle", "mac", "risotto"],
    url: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&auto=format&fit=crop&q=80",
  },
  {
    keywords: ["soup", "stew", "bean", "broth", "curry", "lentil"],
    url: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop&q=80",
  },
  {
    keywords: ["salad", "bowl", "veggie", "vegetable", "avocado", "spinach"],
    url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop&q=80",
  },
  {
    keywords: ["bread", "toast", "sandwich", "pancake", "waffle", "egg", "omelet", "breakfast"],
    url: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&auto=format&fit=crop&q=80",
  },
];

const DEFAULT_DISH_IMAGES = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&auto=format&fit=crop&q=80",
];

export function getRecipeImage(recipe: Recipe): string {
  if (recipe.imageUrl && recipe.imageUrl.trim().startsWith("http")) {
    return recipe.imageUrl;
  }
  const haystack = `${recipe.name} ${recipe.tags.join(" ")}`.toLowerCase();
  for (const entry of DISH_FALLBACKS) {
    if (entry.keywords.some((kw) => haystack.includes(kw))) {
      return entry.url;
    }
  }
  let hash = 0;
  for (let i = 0; i < recipe.name.length; i++) {
    hash = (hash * 31 + recipe.name.charCodeAt(i)) >>> 0;
  }
  return DEFAULT_DISH_IMAGES[hash % DEFAULT_DISH_IMAGES.length];
}

const API_BASE = "/api/chefkit";

function toStringArray(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val.filter((v) => v != null).map((v) => String(v));
  }
  if (typeof val === "string" && val.trim()) {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed.map(String);
    } catch {
      return val
        .split(/\r?\n|,(?=\s*[A-Za-z0-9])/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
}

function toInt(val: unknown, fallback = 0): number {
  if (typeof val === "number" && !Number.isNaN(val)) return Math.round(val);
  if (typeof val === "string") {
    const n = parseInt(val, 10);
    if (!Number.isNaN(n)) return n;
  }
  return fallback;
}

export function normalizeRecipe(raw: Record<string, unknown>): Recipe {
  return {
    id: String(raw.recipe_id ?? raw.id ?? crypto.randomUUID()),
    name: String(raw.recipe_name ?? raw.name ?? raw.title ?? "Untitled Recipe"),
    description: String(raw.recipe_description ?? raw.description ?? ""),
    imageUrl: String(raw.recipe_image_url ?? raw.image_url ?? raw.imageUrl ?? ""),
    ownerId: String(raw.recipe_owner ?? raw.owner_id ?? ""),
    servingsCount: toInt(raw.recipe_servings_count ?? raw.servings, 2),
    prepTime: toInt(raw.recipe_prep_time ?? raw.prep_time, 10),
    cookTime: toInt(raw.recipe_cook_time ?? raw.cook_time, 20),
    calories: toInt(raw.recipe_calories ?? raw.calories, 0),
    ingredients: toStringArray(raw.recipe_ingredients ?? raw.ingredients),
    instructions: toStringArray(raw.recipe_instructions ?? raw.instructions),
    tags: toStringArray(raw.recipe_tags ?? raw.tags),
    isFavorite: Boolean(raw.is_favorite ?? raw.isFavorite ?? false),
    titleAr: raw.title_ar ? String(raw.title_ar) : undefined,
    titleFr: raw.title_fr ? String(raw.title_fr) : undefined,
    tagsAr: raw.tags_ar ? toStringArray(raw.tags_ar) : undefined,
    tagsFr: raw.tags_fr ? toStringArray(raw.tags_fr) : undefined,
    instructionsAr: raw.steps_ar ? toStringArray(raw.steps_ar) : undefined,
    instructionsFr: raw.steps_fr ? toStringArray(raw.steps_fr) : undefined,
  };
}

function authHeaders(token?: string | null): Record<string, string> {
  const h: Record<string, string> = { "Content-Type": "application/json" };
  if (token) h["Authorization"] = `Bearer ${token}`;
  return h;
}

export async function loginChefKit(
  email: string,
  password: string
): Promise<AuthSession> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      data.error || data.message || `Login failed (${res.status})`
    );
  }

  const u = (data.user || {}) as Record<string, unknown>;
  return {
    accessToken: String(data.access_token || ""),
    refreshToken: data.refresh_token ? String(data.refresh_token) : undefined,
    user: {
      id: String(u.id || ""),
      fullName: String(
        u.full_name || u.user_full_name || u.name || email.split("@")[0]
      ),
      email: String(u.email || email),
      phoneNumber: u.phone_number ? String(u.phone_number) : undefined,
      bio: u.bio ? String(u.bio) : undefined,
    },
  };
}

export async function signupChefKit(
  fullName: string,
  email: string,
  password: string
): Promise<{ message: string; needsOtp?: boolean }> {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ full_name: fullName, email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      data.error || data.message || `Signup failed (${res.status})`
    );
  }
  return {
    message:
      data.message ||
      "Account created! Check your email for the verification code, then sign in.",
    needsOtp: true,
  };
}

function parseMaxMinutes(maxTime: string): number {
  if (!maxTime) return 999;
  const parts = maxTime.split(":");
  const mins = parseInt(parts[0], 10);
  return Number.isNaN(mins) ? 999 : mins;
}

export function matchLocalRecipes(
  pantry: string[],
  maxTime?: string,
  limit = 12
): Recipe[] {
  const normalizedPantry = pantry
    .map((p) => p.trim().toLowerCase())
    .filter(Boolean);
  const maxMins = maxTime ? parseMaxMinutes(maxTime) : 999;

  const scored = LOCAL_RECIPES.map((recipe) => {
    const ingText = recipe.ingredients.join(" ").toLowerCase();
    let matched = 0;
    for (const p of normalizedPantry) {
      // Match full phrase or primary word (e.g. "Chicken Breast" -> "chicken")
      const primary = p.split(/\s+/)[0];
      if (ingText.includes(p) || (primary.length >= 4 && ingText.includes(primary))) {
        matched++;
      }
    }
    const totalIngs = Math.max(recipe.ingredients.length, 1);
    const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);
    const withinTime = totalTime <= maxMins;
    const ratio = matched / Math.min(totalIngs, Math.max(normalizedPantry.length, 1));
    const matchScore = Math.min(99, Math.round(ratio * 100));
    const rankScore = matched * 20 + matchScore + (withinTime ? 30 : 0);

    return {
      recipe: { ...recipe, matchScore, matchedCount: matched },
      matched,
      withinTime,
      rankScore,
    };
  });

  scored.sort((a, b) => b.rankScore - a.rankScore);
  const withMatches = scored.filter((s) => s.matched > 0);
  const pool = withMatches.length > 0 ? withMatches : scored;
  return pool.slice(0, limit).map((s) => s.recipe);
}

export async function fetchTrendingRecipes(
  token?: string | null
): Promise<Recipe[]> {
  try {
    const res = await fetch(`${API_BASE}/api/recipes/trending`, {
      headers: authHeaders(token),
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data.map(normalizeRecipe);
      }
    }
  } catch {
    // fall through to local catalog
  }
  return LOCAL_RECIPES.slice(0, 12);
}

export async function fetchSeasonalRecipes(
  token?: string | null
): Promise<Recipe[]> {
  try {
    const res = await fetch(`${API_BASE}/api/recipes/seasonal`, {
      headers: authHeaders(token),
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data.map(normalizeRecipe);
      }
    }
  } catch {
    // fall through to local catalog
  }
  return LOCAL_RECIPES.slice(12, 24);
}

export async function searchRecipesByIngredients(
  ingredients: string[],
  token?: string | null
): Promise<Recipe[]> {
  try {
    const res = await fetch(`${API_BASE}/api/recipes/result`, {
      method: "POST",
      headers: authHeaders(token),
      body: JSON.stringify({ ingredients }),
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data.map(normalizeRecipe);
      }
    }
  } catch {
    // fall through to local matcher
  }
  return matchLocalRecipes(ingredients, undefined, 12);
}

export async function generateAiRecipes(params: {
  ingredients: string[];
  maxTime: string;
  lang: LangCode;
  token?: string | null;
}): Promise<Recipe[]> {
  try {
    const res = await fetch(`${API_BASE}/api/cook`, {
      method: "POST",
      headers: authHeaders(params.token),
      body: JSON.stringify({
        time: params.maxTime,
        lang: params.lang,
        ingredients: params.ingredients,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      const list = Array.isArray(data)
        ? data
        : Array.isArray(data.recipes)
          ? data.recipes
          : [];
      if (list.length > 0) {
        return list.map(normalizeRecipe);
      }
    }
  } catch {
    // fall through to local AI matcher
  }
  return matchLocalRecipes(params.ingredients, params.maxTime, 9);
}

export async function fetchFavorites(token: string): Promise<Recipe[]> {
  const res = await fetch(`${API_BASE}/api/favorites`, {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error(`Failed to load favorites (${res.status})`);
  const data = await res.json();
  return Array.isArray(data)
    ? data.map((r) => ({ ...normalizeRecipe(r), isFavorite: true }))
    : [];
}

export async function toggleFavoriteRecipe(
  recipeId: string,
  token: string
): Promise<boolean> {
  const res = await fetch(`${API_BASE}/api/favorites/${recipeId}/toggle`, {
    method: "POST",
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error(`Toggle favorite failed (${res.status})`);
  const data = await res.json().catch(() => ({}));
  return typeof data.is_favorite === "boolean" ? data.is_favorite : true;
}
