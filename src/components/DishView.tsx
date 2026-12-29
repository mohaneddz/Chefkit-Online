"use client";

import Link from "next/link";
import { INGREDIENT } from "@/data/ingredients";
import { totalMinutes, type Need, type Recipe } from "@/data/recipes";
import { fits, isAvoided, missingFor } from "@/lib/match";
import { addToKitchen, addToShop, toggleSaved, useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";
import { DishArt, Icon, Pic, Ring } from "./Art";
import { Companion } from "./Companion";
import { GuideSwitch } from "./GuideSwitch";

export function DishView({ recipe }: { recipe: Recipe }) {
  const { lang, have, shop, saved, guide, avoid } = useKitchen();
  const ui = UI[lang];
  const main = recipe.needs.filter((need) => !need.extra);
  const missing = missingFor(recipe, have);
  const toBuy = missing.filter((id) => !shop.includes(id));
  const isSaved = saved.includes(recipe.id);

  const line = (need: Need) => {
    const item = INGREDIENT[need.id];
    const got = have.includes(need.id);
    return (
      <li key={need.id} className="need">
        <Pic id={need.id} />
        <span>
          <strong>{item.name[lang]}</strong> {need.qty[lang]}
          {isAvoided(need.id, avoid) && <small className="warn">{ui.leaveOut}</small>}
          {!got && item.swap && <small>{ui.swap} {item.swap[lang]}</small>}
          {!got && shop.includes(need.id) && <small>{ui.onList}</small>}
        </span>
        {got ? <b className="got"><Icon name="check" /></b> : <button className="small" aria-label={`${ui.haveIt}: ${item.name[lang]}`} onClick={() => addToKitchen([need.id])}>{ui.haveIt}</button>}
      </li>
    );
  };
  const lists: [string, Need[]][] = [
    [ui.need, main.filter((need) => !have.includes(need.id))],
    [ui.have, main.filter((need) => have.includes(need.id))],
    [ui.extras, recipe.needs.filter((need) => need.extra)],
  ];

  return (
    <article>
      <div className="dish-hero">
        <i className="blob one" /><i className="blob two" />
        <div className="dish-hero-in">
          <div className="dish-hero-text">
            <Link href="/kitchen" className="back"><Icon name="arrow" flip />{ui.back}</Link>
            <h1>{recipe.name[lang]}</h1>
            <p className="lead">{recipe.about[lang]}</p>
            <p className="tags"><span className="pill glass"><Icon name="clock" />{ui.minutes(totalMinutes(recipe))}</span><span className="pill glass">{ui.levels[recipe.level - 1]}</span><span className="pill glass">{ui.serves(recipe.serves)}</span></p>
            {!fits(recipe, avoid) && <p className="warn">{ui.conflict}</p>}
            <div className="actions">
              <Link href={`/dish/${recipe.id}/cook`} className="main big">{ui.start}<Icon name="arrow" /></Link>
              <button className="outline big" aria-pressed={isSaved} onClick={() => toggleSaved(recipe.id)}><Icon name="heart" />{isSaved ? ui.isSaved : ui.save}</button>
            </div>
          </div>
          <DishArt recipe={recipe} />
        </div>
      </div>
      <Companion recipe={recipe} />
      <div className="dish-body">
        <section className="panel">
          <div className="panel-head">
            <span className="mini-ring"><Ring value={(main.length - missing.length) / main.length} width={11} /></span>
            <p>{ui.ingredientsOf(main.length - missing.length, main.length)}</p>
          </div>
          {lists.map(([title, needs]) => needs.length > 0 && (
            <div key={title}>
              <h2>{title}</h2>
              <ul>{needs.map(line)}</ul>
              {title === ui.need && toBuy.length > 0 && <button className="outline" onClick={() => addToShop(toBuy)}>{ui.addMissing(toBuy.length)}</button>}
            </div>
          ))}
          <p className="note">{ui.basics}</p>
        </section>
        <section>
          <div className="steps-head"><h2>{ui.steps}</h2><GuideSwitch /></div>
          <ol className="steps">
            {recipe.steps.map((step, i) => (
              <li key={i}>
                <p>{step.text[lang]}</p>
                {guide && step.tip && <p className="tip">{step.tip[lang]}</p>}
                <small><Icon name="clock" />{ui.minutes(step.minutes)}{step.wait && `, ${ui.waitStep}`}</small>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
