"use client";

import { useSyncExternalStore } from "react";
import { AVOIDS, INGREDIENT, type Lang } from "@/data/ingredients";
import { RECIPE } from "@/data/recipes";

export type TextSize = "normal" | "large" | "huge";

/** How the pages look and are controlled. Opened with "Make it yours". */
export interface Look {
  size: TextSize;
  contrast: boolean;
  calm: boolean;
  simple: boolean;
  /** Control cooking by moving a hand in front of the camera. */
  wave: boolean;
  /** Flash the screen when a timer ends. */
  flash: boolean;
}
export const PLAIN: Look = { size: "normal", contrast: false, calm: false, simple: false, wave: false, flash: false };

export interface Kitchen {
  lang: Lang;
  /** Foods this home does not eat. */
  avoid: string[];
  /** The chosen reading voice for each language. */
  voice: Partial<Record<Lang, string>>;
  /** Extra help in cooking steps. */
  guide: boolean;
  look: Look;
  have: string[];
  soon: string[];
  saved: string[];
  shop: string[];
}

const KEY = "chefkit-new";
const START: Kitchen = { lang: "en", avoid: [], voice: {}, guide: true, look: PLAIN, have: [], soon: [], saved: [], shop: [] };

let state: Kitchen | null = null;
const listeners = new Set<() => void>();

const ids = (value: unknown, known: Record<string, unknown>): string[] =>
  Array.isArray(value) ? [...new Set(value)].filter((x): x is string => typeof x === "string" && x in known) : [];

function load(): Kitchen {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    const have = ids(raw.have, INGREDIENT);
    return {
      lang: ["en", "fr", "ar"].includes(raw.lang) ? raw.lang : START.lang,
      avoid: ids(raw.avoid, Object.fromEntries(AVOIDS.map((x) => [x, 1]))),
      voice: raw.voice && typeof raw.voice === "object" ? raw.voice : {},
      guide: typeof raw.guide === "boolean" ? raw.guide : true,
      look: readLook(raw.look),
      have,
      soon: ids(raw.soon, INGREDIENT).filter((x) => have.includes(x)),
      saved: ids(raw.saved, RECIPE),
      shop: ids(raw.shop, INGREDIENT),
    };
  } catch {
    return START;
  }
}

function readLook(raw: unknown): Look {
  const from = (raw && typeof raw === "object" ? raw : {}) as Partial<Look>;
  const on = (key: keyof Look) => from[key] === true;
  return { size: from.size === "large" || from.size === "huge" ? from.size : "normal", contrast: on("contrast"), calm: on("calm"), simple: on("simple"), wave: on("wave"), flash: on("flash") };
}

const current = () => (state ??= load());

export function update(change: Partial<Kitchen>) {
  state = { ...current(), ...change };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked. The page still works until it is closed.
  }
  listeners.forEach((listener) => listener());
}

export const updateLook = (change: Partial<Look>) => update({ look: { ...current().look, ...change } });

const without = (list: string[], remove: string[]) => list.filter((x) => !remove.includes(x));

export const addToKitchen = (add: string[]) => {
  const { have, shop } = current();
  update({ have: [...new Set([...have, ...add])], shop: without(shop, add) });
};
export const removeFromKitchen = (remove: string[]) => {
  const { have, soon } = current();
  update({ have: without(have, remove), soon: without(soon, remove) });
};
export const toggleIn = (key: "soon" | "saved" | "avoid", id: string) => {
  const list = current()[key];
  update({ [key]: list.includes(id) ? without(list, [id]) : [...list, id] });
};
export const addToShop = (add: string[]) => {
  update({ shop: [...new Set([...current().shop, ...add])] });
  showToast({ kind: "shop", count: add.length });
};
/** Saves a dish or takes it out, and says so. */
export const toggleSaved = (id: string) => {
  toggleIn("saved", id);
  showToast({ kind: current().saved.includes(id) ? "saved" : "removed", id });
};
export const removeFromShop = (id: string) => update({ shop: without(current().shop, [id]) });

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** What just worked. Kept apart from the kitchen, because it is never stored. */
type Done = { kind: "saved" | "removed"; id: string } | { kind: "shop"; count: number };
let toast: (Done & { key: number }) | null = null;
let shown = 0;
const showToast = (done: Done) => {
  toast = { ...done, key: ++shown };
  listeners.forEach((listener) => listener());
};
export const hideToast = () => {
  if (!toast) return;
  toast = null;
  listeners.forEach((listener) => listener());
};
export const useToast = () => useSyncExternalStore(subscribe, () => toast, () => null);

export const useKitchen = () => useSyncExternalStore(subscribe, current, () => START);
