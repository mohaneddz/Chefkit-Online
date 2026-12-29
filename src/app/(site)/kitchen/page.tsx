"use client";

import { useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Bowl, fly, Icon, Pic } from "@/components/Art";
import { DishRow } from "@/components/Dishes";
import { HomeNeeds } from "@/components/HomeNeeds";
import { IngredientInput } from "@/components/IngredientInput";
import { VoiceSheet } from "@/components/VoiceSheet";
import { GROUPS, INGREDIENT, INGREDIENTS, type Group } from "@/data/ingredients";
import { RECIPES } from "@/data/recipes";
import { bestNext, closeness, fits, matchRecipes } from "@/lib/match";
import { addToKitchen, removeFromKitchen, toggleIn, update, useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";

/** Lets dishes slide to their new place, unless the person prefers less motion. */
function animate(change: () => void) {
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) change();
  else document.startViewTransition(() => flushSync(change));
}
const SHOWN = 3;

export default function KitchenPage() {
  const { lang, have, soon, avoid } = useKitchen();
  const ui = UI[lang];
  const [group, setGroup] = useState<Group | null>(null);
  const [all, setAll] = useState(false);
  const [talking, setTalking] = useState(false);
  const [cleared, setCleared] = useState<{ have: string[]; soon: string[] } | null>(null);

  const matches = matchRecipes(have, soon, avoid).filter((m) => m.missing.length < 3);
  const ready = matches.filter((m) => !m.missing.length).length;
  const best = bestNext(have, avoid);
  const hidden = RECIPES.filter((r) => !fits(r, avoid)).length;
  const summary = ui.summary(ready, matches.length);
  const listed = all ? matches : matches.slice(0, SHOWN);

  const add = (ids: string[]) => animate(() => addToKitchen(ids));
  const remove = (id: string) => animate(() => removeFromKitchen([id]));
  const pick = (id: string) => (event: MouseEvent<HTMLButtonElement>) => {
    if (have.includes(id)) return remove(id);
    fly(event.currentTarget);
    addToKitchen([id]);
  };

  return (
    <div className="page">
      <section className="counter">
        <div className="counter-text">
          <h1>{ui.titleParts[0]}<em>{ui.titleParts[1]}</em></h1>
          <p>{ui.intro}</p>
          <IngredientInput onAdd={add} onTalk={() => setTalking(true)} />
          {have.length > 0 ? (
            <>
              <h2 className="hidden">{ui.yours}</h2>
              <ul className="chips">
                {have.map((id) => {
                  const name = INGREDIENT[id].name[lang];
                  const isSoon = soon.includes(id);
                  return (
                    <li key={id} className={isSoon ? "chip soon" : "chip"}>
                      <button aria-pressed={isSoon} aria-label={ui.useSoon(name)} title={ui.useSoon(name)} onClick={() => animate(() => toggleIn("soon", id))}><Icon name="clock" /></button>
                      <Pic id={id} />{name}
                      <button aria-label={ui.remove(name)} onClick={() => remove(id)}><Icon name="close" /></button>
                    </li>
                  );
                })}
              </ul>
              <p className="note">{ui.soonHint} <button className="link" onClick={() => { setCleared({ have, soon }); animate(() => update({ have: [], soon: [] })); }}>{ui.clear}</button></p>
            </>
          ) : (
            <p className="start">
              {cleared && <span role="status">{ui.cleared} <button className="link" onClick={() => { update(cleared); setCleared(null); }}>{ui.undo}</button></span>}
              <button className="preset" onClick={() => add(["chicken_breast", "garlic", "rice"])}><Pic id="chicken_breast" /><Pic id="garlic" /><Pic id="rice" />{ui.tryIt}</button>
            </p>
          )}
          <HomeNeeds />
        </div>
        <Bowl items={have} value={closeness(matches[0])} label={have.length ? summary : ui.bowlEmpty} />
      </section>

      <div className="split">
        <section aria-labelledby="browse">
          <h2 id="browse">{ui.browse}</h2>
          <div className="filters">
            <button aria-pressed={!group} onClick={() => setGroup(null)}>{ui.all}</button>
            {GROUPS.map((g) => <button key={g} aria-pressed={group === g} onClick={() => setGroup(g)}>{ui.groupNames[g]}</button>)}
          </div>
          <div className="shelf">
            {INGREDIENTS.filter((x) => !group || x.group === group).map((x) => (
              <button key={x.id} className="item" aria-pressed={have.includes(x.id)} onClick={pick(x.id)}>
                <Pic id={x.id} /><span>{x.name[lang]}</span>
                <b><Icon name={have.includes(x.id) ? "check" : "plus"} /></b>
              </button>
            ))}
          </div>
          <p className="note">{ui.basics}</p>
          {have.length > 0 && <a className="jump" href="#dishes"><span>{summary}</span><strong>{ui.see}</strong></a>}
        </section>

        <section id="dishes" className="matches" aria-labelledby="dishes-title">
          <h2 id="dishes-title">{ui.dishes}</h2>
          <p role="status" className="facts">{have.length ? summary : ui.emptyTitle}</p>
          {best && (
            <div className="best">
              <Pic id={best.id} />
              <p>{ui.best(INGREDIENT[best.id].name[lang].toLowerCase(), best.count)}</p>
              <button onClick={(event) => { fly(event.currentTarget.parentElement); addToKitchen([best.id]); }}>{ui.haveIt}</button>
            </div>
          )}
          {have.length > 0 && matches.length === 0 && <p>{ui.noneClose}</p>}
          <ul>{listed.map((m) => <DishRow key={m.recipe.id} recipe={m.recipe} />)}</ul>
          {matches.length > SHOWN && !all && <button className="outline" onClick={() => setAll(true)}>{ui.more(matches.length - SHOWN)}</button>}
          {hidden > 0 && <p className="note">{ui.hiddenDishes(hidden)}</p>}
        </section>
      </div>
      {talking && <VoiceSheet onClose={() => setTalking(false)} />}
    </div>
  );
}
