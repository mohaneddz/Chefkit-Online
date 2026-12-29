"use client";

import Link from "next/link";
import { INGREDIENT } from "@/data/ingredients";
import { totalMinutes, type Recipe } from "@/data/recipes";
import { missingFor } from "@/lib/match";
import { toggleSaved, useKitchen } from "@/lib/store";
import { joinNames, UI } from "@/lib/text";
import { DishArt, Icon, Ring } from "./Art";

function useDish(recipe: Recipe) {
  const { lang, have, soon, saved } = useKitchen();
  const ui = UI[lang];
  const names = (ids: string[]) => joinNames(ids.map((id) => INGREDIENT[id].name[lang]), lang).toLowerCase();
  const main = recipe.needs.filter((need) => !need.extra).length;
  const missing = missingFor(recipe, have);
  const saves = recipe.needs.map((need) => need.id).filter((id) => soon.includes(id));
  return { lang, ui, names, main, missing, saves, started: missing.length < main, isSaved: saved.includes(recipe.id) };
}

/** Compact, with a ring that fills as ingredients are added. */
export function DishRow({ recipe }: { recipe: Recipe }) {
  const { lang, ui, names, main, missing, saves } = useDish(recipe);
  return (
    <li style={{ viewTransitionName: `dish-${recipe.id}` }}>
      <Link href={`/dish/${recipe.id}`} className={missing.length ? "dish-row" : "dish-row ready"}>
        <span className="dish-thumb"><Ring value={(main - missing.length) / main} width={6} /><DishArt recipe={recipe} /></span>
        <span className="dish-text">
          <strong>{recipe.name[lang]}</strong>
          <span className="facts">{ui.minutes(totalMinutes(recipe))} · {ui.levels[recipe.level - 1]}</span>
          <span className="state">{missing.length ? ui.missing(names(missing)) : <><Icon name="check" />{ui.complete}</>}</span>
          {saves.length > 0 && <span className="state soon"><Icon name="clock" />{ui.usesSoon(names(saves))}</span>}
        </span>
      </Link>
    </li>
  );
}

/** Large, with the picture first. */
export function DishCard({ recipe }: { recipe: Recipe }) {
  const { lang, ui, main, missing, started, isSaved } = useDish(recipe);
  const name = recipe.name[lang];
  return (
    <li className="dish-card">
      <Link href={`/dish/${recipe.id}`}>
        <DishArt recipe={recipe} />
        <span className={`badge level-${recipe.level}`}>{ui.levels[recipe.level - 1]}</span>
        <span className="dish-card-text">
          <strong>{name}</strong>
          <span className="facts">
            <span><Icon name="clock" />{ui.minutes(totalMinutes(recipe))}</span>
            {started && <span className={missing.length ? "" : "ok"}>{missing.length ? ui.ingredientsOf(main - missing.length, main) : ui.complete}</span>}
          </span>
        </span>
      </Link>
      <button className="heart" aria-pressed={isSaved} aria-label={`${ui.save}: ${name}`} onClick={() => toggleSaved(recipe.id)}><Icon name="heart" /></button>
    </li>
  );
}
