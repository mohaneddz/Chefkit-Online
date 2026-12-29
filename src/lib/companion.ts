import { COOKED, RESCUES, TERMS, type Help } from "@/data/cooking-help";
import { AVOIDS, INGREDIENT, type Avoid, type Lang } from "@/data/ingredients";
import { totalMinutes, type Recipe } from "@/data/recipes";
import { missingFor, plain, readIngredients } from "./match";
import { readCommand, type Command } from "./speech";
import { joinNames, UI } from "./text";

export interface Situation {
  recipe: Recipe;
  lang: Lang;
  have: string[];
  avoid: string[];
  /** The step on screen while cooking. Missing on the dish page. */
  step?: number;
  /** Milliseconds left on the timer of this step. */
  left?: number;
}
export interface Reply {
  text: string;
  act?: Command;
}

/* All patterns below meet text without capitals, accents or apostrophes. */
const QUESTION = /\?|؟|\b(?:how|what|which|when|why|can|could|should|is|are|do|does|instead|substitute|replace|comment|combien|quel|quelle|quoi|quand|pourquoi|puis je|peut on|est ce|qu est|remplacer|a la place)\b|(?:^|\s)(?:كيف|كم|ما|ماذا|متى|لماذا|هل|بدل|بديل)(?=\s|$)/;
export const isQuestion = (text: string) => QUESTION.test(plain(text));

const WAKE = /^\s*(?:(?:hey|ok|okay|hello|dis|bonjour|يا)\s+)?(?:chef ?kit|chefkit|chef|شيف|الشيف)(?![\p{L}])[\s,،:]*/iu;
/** In hands-free mode, people start with "Chef" to speak to the companion. */
export const afterWakeWord = (heard: string) => (WAKE.test(heard) ? heard.replace(WAKE, "").trim() : null);

const SWAP = /\b(?:no|not have|don t have|dont have|haven t|without|out of|instead|substitute|replace|swap|sans|pas de|pas d|plus de|plus d|remplac\w*|a la place|substitu\w*)\b|بدون|بدل|بديل|استبد|ليس عندي|ليس لدي|ما عندي|لا املك|نفد/;
const HOW_LONG = /how long|how much time|time (?:is )?left|how many minutes|combien de temps|combien de minutes|temps (?:reste|restant)|كم (?:من )?(?:الوقت|دقيقة|وقت)|كم بقي|المدة|متى ينتهي/;
const LEFT = /left|remain|reste|restant|بقي|ينتهي/;
const HOW_MUCH = /how (?:much|many)|what amount|combien|quelle quantite|quantite|كم|كمية|مقدار/;
const COOKED_YET = /\b(?:ready|done|cooked|raw|undercooked|pink|rose|pret|prete|prets|cuit|cuite|cuits|cru|crue)\b|جاهز|ناضج|نضج|ينضج|نيء|وردي|استوى/;
const NEEDS = /what (?:do i need|ingredients)|\bingredients\b|de quoi (?:ai je|j ai) besoin|que me manque|what (?:am i|is) missing|المكونات|ماذا احتاج|ما الذي ينقص|ماذا ينقص/;
const EXPLAIN = /what (?:do i|should i) do|what now|explain|don t understand|dont understand|i m lost|que (?:dois je )?faire|expliqu|comprends? pas|je suis perdu|ماذا افعل|اشرح|لم افهم|لا افهم/;
const PEOPLE = /(\d+)\s*(?:people|persons?|guests?|of us|servings?|portions?|personnes?|invites?|convives|اشخاص|شخص|افراد|ضيوف)|(?:we are|we re|nous sommes|on est|نحن|serves?|pour|for)\s+(\d+)(?!\s*(?:min|h|g|ml|دق))/;
const SERVES = /how many (?:people|persons|servings)|combien de (?:personnes|portions)|كم شخص|لكم/;
const CONTAINS = /\b(?:contain|contains|allerg\w*|safe|is there|are there|vegetarian|vegan|contient|y a|vegetarien\w*)\b|يحتوي|تحتوي|فيه|حساسية|نباتي/;
const DIET = /\b(?:vegetarian|vegan|vegetarien\w*)\b|نباتي/;
const FREE = /\b(?:free|sans)\b|خال/;
const WHAT_NEXT = /\b(?:what s|what is|what comes|whats) next\b|\bnext step\b|et apres|prochaine etape|etape suivante|ما التالي|ماذا بعد|الخطوة التالية/;
const MOVE = /\b(?:go|move|take me|skip|passer?|passez|aller)\b|انتقل|اذهب/;
/** In "butter instead of oil", only the part after these words is missing. */
const INSTEAD = /instead of|in place of|a la place (?:de|du|des)|au lieu (?:de|du|des)|بدلا من|بدل/;
const HELLO = /^(?:hi|hello|hey|salut|bonjour|salam|سلام|مرحبا|السلام عليكم)\b|^(?:سلام|مرحبا|السلام)/;
const THANKS = /\b(?:thanks|thank you|merci)\b|شكرا/;

const AVOID_WORDS: Record<Avoid, RegExp> = {
  meat: /\b(?:meat|viande|vegetarian|vegetarien\w*|vegan)\b|لحم|نباتي/,
  fish: /\b(?:fish|seafood|poisson|vegetarian|vegetarien\w*|vegan)\b|سمك|نباتي/,
  dairy: /\b(?:dairy|lactose|milk|laitiers?|lait|vegan)\b|البان|حليب|لاكتوز/,
  eggs: /\b(?:eggs?|oeufs?|vegan)\b|بيض/,
  gluten: /\b(?:gluten|wheat|ble)\b|غلوتين|قمح/,
  nuts: /\b(?:nuts?|almonds?|peanuts?|noix|amandes?|fruits a coque)\b|مكسرات|لوز/,
};

const NUMBERS: Record<string, number> = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12,
  deux: 2, trois: 3, quatre: 4, cinq: 5, sept: 7, huit: 8, neuf: 9, dix: 10, douze: 12,
  "شخصين": 2, "اثنان": 2, "ثلاثة": 3, "اربعة": 4, "خمسة": 5, "ستة": 6, "سبعة": 7, "ثمانية": 8, "تسعة": 9, "عشرة": 10,
};
const digits = (text: string) =>
  text
    .replace(/[٠-٩]/g, (x) => String(x.charCodeAt(0) - 0x660))
    .replace(/\p{L}+/gu, (word) => {
      // "لاربعة" is "for four" in one word.
      const bare = word.replace(/^ل(?=شخصين|ثلاث|اربع|خمس|ست|سبع|ثمان|تسع|عشر)/, "");
      return bare === "شخصين" ? "2 شخص" : bare in NUMBERS ? String(NUMBERS[bare]) : word;
    });

/** 1.5 becomes "1½". Large amounts are rounded, because nobody weighs 233 g. */
function amount(value: number): string {
  if (value >= 20) return String(Math.round(value / 10) * 10);
  // Quarters only matter for small amounts: 2½ onions, but ¾ of a cup.
  const quarters = value >= 2 ? Math.round(value * 2) * 2 : Math.max(1, Math.round(value * 4));
  const whole = Math.floor(quarters / 4);
  return `${whole || ""}${["", "¼", "½", "¾"][quarters % 4]}`;
}

/** "To serve" or "a few leaves" stays the same: the cook decides. */
const VAGUE = /^(?:to |for |a little|a few|the zest|pour |un peu|quelques|le zeste|لل|قليل|بضع|قطرات|البشر)/;

/** Changes an amount for more or fewer people. Words such as "a handful" keep their text and get "× 2". */
export function scale(quantity: string, factor: number): string {
  if (factor === 1 || VAGUE.test(quantity)) return quantity;
  const found = /^(\d+)(\s(?:and a half|et demie?|ونصف)|\s?كوب ونصف)?(.*)$/.exec(quantity);
  const base = found && !found[2] ? Number(found[1]) : 0;
  const result = base * factor;
  if (!found || base === 0 || (found[3] && (base === 1 || result < 2)) || /half|quarter|demi|quart|نصف|ربع/.test(quantity)) {
    return `${quantity} × ${amount(factor)}`;
  }
  return amount(result) + found[3];
}

const time = (ms: number) => `${Math.floor(ms / 60_000)}:${String(Math.ceil((ms % 60_000) / 1000) % 60).padStart(2, "0")}`;
const helpFor = (list: Help[], text: string) => list.find((x) => x.words.test(text));

/** The cooking words in a step, so beginners can open their meaning. "Measures" would appear everywhere, so it is left out. */
export const termsIn = (text: string) => TERMS.filter((x) => x.id !== "measures" && x.words.test(plain(text))).slice(0, 2);

const kindOf = (id: string) =>
  id === "chicken_breast" ? "chicken" : id === "ground_beef" || id === "merguez" ? "mince" : id === "beef" ? "beef" : id === "salmon" ? "fish" : id === "eggs" ? "eggs" : null;

/** Answers from the recipe and a small cooking guide. Returns null when it does not know, and never guesses. */
export function answer(question: string, { recipe, lang, have, avoid, step: at, left }: Situation): Reply | null {
  const ask = UI[lang].ask;
  const q = digits(plain(question));
  const words = q.split(/\s+/).filter(Boolean).length;
  const step = at === undefined ? undefined : recipe.steps[at];
  const swapping = SWAP.test(q);
  const missing = INSTEAD.exec(q);
  const after = missing ? readIngredients(q.slice(missing.index + missing[0].length)).found : [];
  // "What can I use instead?" has nothing after it, so then the whole question counts.
  const compared = !!missing && !after.length && q.length - missing.index - missing[0].length > 2;
  const uses = (id: string) => recipe.needs.some((need) => need.id === id);
  // In French, couscous grain is also called "semoule".
  const found = (after.length ? after : readIngredients(question).found).map((id) => (id === "semolina" && !uses(id) && uses("couscous") ? "couscous" : id));
  const name = (id: string) => INGREDIENT[id].name[lang];
  const names = (ids: string[]) => joinNames(ids.map(name), lang);

  // Danger comes first.
  if (/\bfire\b|\bflames?\b|prend feu|flammes|incendie|حريق|اشتعل/.test(q)) return { text: RESCUES.find((x) => x.id === "fire")!.text[lang] };

  // Short orders control the cooking page.
  const command = words <= 2 || (words <= 5 && !isQuestion(question)) ? readCommand(question) : null;
  if (command) {
    if (!step) return { text: ask.notCooking };
    if (command === "timer" && !step.wait) return { text: ask.noTimer };
    return { text: ask.acts[command], act: command };
  }

  if (WHAT_NEXT.test(q) && words <= 9) {
    if (!step) return { text: ask.notCooking };
    if (MOVE.test(q)) return { text: ask.acts.next, act: "next" };
    const following = recipe.steps[at! + 1];
    return { text: following ? ask.nextStep(following.text[lang]) : ask.lastStep };
  }

  const rescue = helpFor(RESCUES, q);
  if (rescue) return { text: rescue.text[lang] };

  const people = PEOPLE.exec(q);
  const count = people ? Number(people[1] ?? people[2]) : 0;
  if (count >= 1 && count <= 30) {
    const factor = count / recipe.serves;
    if (factor === 1) return { text: ask.sameServes(count) };
    const wanted = found.length ? recipe.needs.filter((need) => found.includes(need.id)) : recipe.needs.filter((need) => !need.extra);
    const lines = (wanted.length ? wanted : recipe.needs).map((need) => `${name(need.id)}: ${scale(need.qty[lang], factor)}`);
    return { text: `${ask.forPeople(count, recipe.serves)}\n${lines.join("\n")}\n${ask.timeChanges}` };
  }
  if (SERVES.test(q)) return { text: ask.serves(recipe.serves) };

  if (CONTAINS.test(q) || (FREE.test(q) && isQuestion(question) && AVOIDS.some((tag) => AVOID_WORDS[tag].test(q)) && !found.length)) {
    const tags = AVOIDS.filter((tag) => AVOID_WORDS[tag].test(q));
    if (tags.length) {
      const has = recipe.needs.filter((need) => tags.includes(INGREDIENT[need.id].tag as Avoid) || (need.id === "honey" && /\bvegan\b/.test(q)));
      const main = has.filter((need) => !need.extra).map((need) => need.id);
      const extra = has.filter((need) => need.extra).map((need) => need.id);
      const suits = DIET.test(q) || FREE.test(q);
      const verdict = main.length ? (suits ? ask.notFor : ask.contains)(names(main)) : suits ? ask.suits : ask.containsNot;
      return { text: [verdict, extra.length ? ask.containsExtra(names(extra)) : "", ask.checkPack].filter(Boolean).join(" ") };
    }
    if (found.length) {
      const inside = found.filter((id) => recipe.needs.some((need) => need.id === id));
      return { text: `${inside.length ? ask.contains(names(inside)) : ask.notInDish(names(found))} ${ask.checkPack}` };
    }
    return null;
  }

  if (swapping && compared) return null;
  if (swapping && found.length) {
    const lines = found.map((id) => {
      const need = recipe.needs.find((x) => x.id === id);
      const swap = INGREDIENT[id].swap?.[lang];
      if (!need) return ask.notInDish(name(id));
      if (need.extra) return `${ask.optional(name(id))}${swap ? ` ${ask.orUse(swap)}` : ""}`;
      return swap ? ask.useSwap(name(id), swap) : "";
    });
    // One unknown swap means the whole answer is not certain.
    if (lines.some((line) => !line)) return null;
    return { text: [...lines, avoid.length ? ask.checkPack : ""].filter(Boolean).join(" ") };
  }

  if (HOW_LONG.test(q)) {
    if (step && left !== undefined) return { text: left > 0 ? ask.timeLeft(time(left)) : ask.timeUp };
    if (step && !/\b(?:total|whole|all|dish|tout|total|plat)\b|كله|الطبق/.test(q)) {
      const rest = recipe.steps.slice(at).reduce((sum, x) => sum + x.minutes, 0);
      return { text: LEFT.test(q) ? ask.dishLeft(rest) : `${ask.stepTakes(step.minutes)} ${ask.dishLeft(rest)}` };
    }
    return { text: ask.dishTakes(totalMinutes(recipe)) };
  }

  if (COOKED_YET.test(q)) {
    const asked = found.map(kindOf).find(Boolean);
    const inDish = [...(step ? readIngredients(step.text[lang]).found : []), ...recipe.needs.map((need) => need.id)].map(kindOf).find(Boolean);
    const kind = asked ?? (found.length ? null : inDish);
    const tip = !found.length || asked ? step?.tip?.[lang] : undefined;
    if (!asked && tip) return { text: [tip, kind && step?.wait ? COOKED[kind][lang] : ""].filter(Boolean).join(" ") };
    if (kind) return { text: COOKED[kind][lang] };
    return null;
  }

  if (HOW_MUCH.test(q) && found.length) {
    const lines = found.map((id) => {
      const need = recipe.needs.find((x) => x.id === id);
      return need ? `${name(id)}: ${need.qty[lang]}.` : ask.notInDish(name(id));
    });
    return { text: lines.join(" ") };
  }
  if (HOW_MUCH.test(q) && /\bsalt\b|\bsel\b|ملح/.test(q)) return { text: ask.salt };

  if (NEEDS.test(q)) {
    const lacking = missingFor(recipe, have);
    const list = recipe.needs.filter((need) => !need.extra).map((need) => `${name(need.id)}: ${need.qty[lang]}`).join("\n");
    return { text: `${list}\n${lacking.length ? ask.missing(names(lacking)) : UI[lang].complete}` };
  }

  const term = helpFor(TERMS, q);
  if (term && words <= 8) return { text: term.text[lang] };

  if (EXPLAIN.test(q) && step) {
    const meaning = termsIn(step.text[lang]).map((x) => x.text[lang]);
    return { text: [step.text[lang], step.tip?.[lang], ...meaning].filter(Boolean).join(" ") };
  }
  if (THANKS.test(q) && words <= 5) return { text: ask.welcome };
  if (HELLO.test(q) && words <= 4) return { text: ask.hello(recipe.name[lang]) };
  return null;
}

export type AskProblem = "off" | "busy" | "failed";
/** Asks the online AI, through our own server so that the key stays secret. */
export async function askOnline(question: string, { recipe, lang, avoid, step }: Situation, before: { q: string; a: string }[]): Promise<{ text: string } | { problem: AskProblem }> {
  try {
    const response = await fetch("/api/companion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, dish: recipe.id, lang, avoid, step, before: before.slice(-3) }),
      signal: AbortSignal.timeout(25_000),
    });
    const data = await response.json();
    return typeof data.text === "string" && data.text ? { text: data.text } : { problem: data.problem ?? "failed" };
  } catch {
    return { problem: "failed" };
  }
}

let ready: Promise<boolean> | undefined;
/** True when someone added a key on the server. */
export const onlineReady = () =>
  (ready ??= fetch("/api/companion").then((x) => x.json()).then((x) => x.ai === true).catch(() => { ready = undefined; return false; }));
