"use client";

import { useState } from "react";
import { Icon } from "@/components/Art";
import { DishCard } from "@/components/Dishes";
import { RECIPES, totalMinutes, type Recipe } from "@/data/recipes";
import { dishSearch, fits } from "@/lib/match";
import { useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";

const FILTERS: Record<string, (r: Recipe) => boolean> = {
  all: () => true,
  quick: (r) => totalMinutes(r) <= 30,
  easy: (r) => r.level === 1,
  noMeat: (r) => fits(r, ["meat", "fish"]),
  algerian: (r) => !!r.tags?.includes("dz"),
  sweet: (r) => !!r.tags?.includes("sweet"),
};

export default function DishesPage() {
  const { lang, avoid } = useKitchen();
  const ui = UI[lang];
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const names: Record<string, string> = { all: ui.all, quick: ui.quick, easy: ui.easy, noMeat: ui.noMeat, algerian: ui.algerian, sweet: ui.sweet };
  const allowed = RECIPES.filter((r) => fits(r, avoid));
  const list = allowed.filter(FILTERS[filter]).filter(dishSearch(query));
  const hidden = RECIPES.length - allowed.length;
  return (
    <div className="page center">
      <p className="pill orange"><span aria-hidden="true">🍽️</span> {ui.collection}</p>
      <h1>{ui.explore[0]}<em>{ui.explore[1]}</em>{ui.explore[2]}</h1>
      <p className="lead">{ui.exploreText}</p>
      <form className="ask-row find" role="search" onSubmit={(event) => event.preventDefault()}>
        <Icon name="search" />
        <input type="text" aria-label={ui.findDish} placeholder={ui.findDish} value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" enterKeyHint="search" />
        {query && <button type="button" className="find-clear" aria-label={ui.clearSearch} onClick={(event) => { setQuery(""); event.currentTarget.form?.querySelector("input")?.focus(); }}><Icon name="close" /></button>}
      </form>
      <div className="filters">
        {Object.keys(FILTERS).map((key) => <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{names[key]}</button>)}
      </div>
      <p role="status" className="facts">{ui.dishCount(list.length)}{hidden > 0 && `. ${ui.hiddenDishes(hidden)}`}</p>
      {!list.length && (
        <div className="none">
          <p>{ui.noDish}</p>
          <button className="dark" onClick={() => { setQuery(""); setFilter("all"); }}>{ui.showAll}</button>
        </div>
      )}
      <ul className="cards">{list.map((recipe) => <DishCard key={recipe.id} recipe={recipe} />)}</ul>
    </div>
  );
}
