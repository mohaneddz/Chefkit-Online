import { INGREDIENT, INGREDIENTS } from "@/data/ingredients";
import { RECIPES, totalMinutes, type Recipe } from "@/data/recipes";

export interface Match {
  recipe: Recipe;
  missing: string[];
  soon: string[];
}

export const missingFor = (recipe: Recipe, have: string[]) =>
  recipe.needs.filter((need) => !need.extra && !have.includes(need.id)).map((need) => need.id);

export const isAvoided = (id: string, avoid: string[]) => {
  const tag = INGREDIENT[id].tag;
  return !!tag && avoid.includes(tag);
};
/** A dish fits when none of its main ingredients is avoided. Extras can be left out. */
export const fits = (recipe: Recipe, avoid: string[]) => !recipe.needs.some((need) => !need.extra && isAvoided(need.id, avoid));

/** Dishes that use at least one main ingredient the person has, best first. */
export function matchRecipes(have: string[], soon: string[], avoid: string[] = []): Match[] {
  return RECIPES.filter((r) => fits(r, avoid) && r.needs.some((need) => !need.extra && have.includes(need.id)))
    .map((recipe) => ({
      recipe,
      missing: missingFor(recipe, have),
      soon: recipe.needs.filter((need) => soon.includes(need.id)).map((need) => need.id),
    }))
    .sort(
      (a, b) =>
        a.missing.length - b.missing.length ||
        b.soon.length - a.soon.length ||
        totalMinutes(a.recipe) - totalMinutes(b.recipe)
    );
}

/** The one ingredient that would complete the most dishes. */
export function bestNext(have: string[], avoid: string[]): { id: string; count: number } | null {
  const counts = new Map<string, number>();
  for (const { missing } of matchRecipes(have, [], avoid)) {
    if (missing.length === 1) counts.set(missing[0], (counts.get(missing[0]) ?? 0) + 1);
  }
  const [best] = [...counts].sort((a, b) => b[1] - a[1]);
  return best ? { id: best[0], count: best[1] } : null;
}

export const plain = (text: string) =>
  text.toLowerCase().replace(/œ/g, "oe").normalize("NFD").replace(/\p{M}/gu, "").replace(/[’']/g, " ").trim();

const TERMS = INGREDIENTS.flatMap((x) =>
  [...Object.values(x.name), ...(x.also ?? [])].map((term) => ({ id: x.id, term: plain(term) }))
).sort((a, b) => b.term.length - a.term.length);

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PATTERNS = TERMS.map(({ id, term }) => ({
  id,
  pattern: new RegExp(`(^|[^\\p{L}])(?:وال|بال|ال|و)?${escape(term)}(?:s|es)?(?=$|[^\\p{L}])`, "gu"),
}));

const FILLER =
  /^(?:i have|i ve got|we have|there is|there are|some|a|an|the|j ai|on a|il y a|du|de la|des|de l|un|une|le|la|les|l|عندي|لدي|لدينا)\s+/u;

const REMOVE = /\b(remove|delete|no more|without)\b|enl[eè]ve|retire|supprime|احذف|ازل|بدون/iu;
export const isRemoval = (sentence: string) => REMOVE.test(sentence);

/** Finds ingredients in a typed or spoken sentence, and the parts that were not understood. */
export function readIngredients(sentence: string): { found: string[]; unknown: string[] } {
  const found: string[] = [];
  const unknown: string[] = [];
  // Black pepper and oil are expected in every kitchen, so they must not select peppers or olives.
  const text = plain(sentence).replace(/black pepper|poivre noir|فلفل اسود|olive oil|huile d olive|زيت (?:ال)?زيتون/g, " ");
  for (const part of text.split(/[,;.،\n]+|\s(?:and|et|with|avec|plus)\s|\sو\s/u)) {
    let rest = ` ${part.trim()} `;
    let hit = false;
    for (const { id, pattern } of PATTERNS) {
      const next = rest.replace(pattern, "$1 ");
      if (next !== rest) {
        hit = true;
        if (!found.includes(id)) found.push(id);
        rest = next;
      }
    }
    let left = part.trim();
    for (let previous = ""; previous !== left; ) {
      previous = left;
      left = left.replace(FILLER, "");
    }
    if (!hit && left.length > 1) unknown.push(left);
  }
  return { found, unknown };
}

/** Finds a dish by its name or by its ingredients, in any of the three languages. */
export function dishSearch(query: string): (recipe: Recipe) => boolean {
  const words = plain(query);
  if (!words) return () => true;
  const { found } = readIngredients(query);
  return (recipe) =>
    Object.values(recipe.name).some((name) => plain(name).includes(words)) ||
    recipe.needs.some((need) => Object.values(INGREDIENT[need.id].name).some((name) => plain(name).startsWith(words))) ||
    (found.length > 0 && found.every((id) => recipe.needs.some((need) => need.id === id)));
}

/** From 0 to 1: how much of a dish's main ingredients are already there. */
export const closeness = (match: Match | undefined) =>
  match ? 1 - match.missing.length / match.recipe.needs.filter((need) => !need.extra).length : 0;
