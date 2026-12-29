"use client";

import Link from "next/link";
import { DishCard } from "@/components/Dishes";
import { RECIPE } from "@/data/recipes";
import { useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";

export default function SavedPage() {
  const { lang, saved } = useKitchen();
  const ui = UI[lang];
  return (
    <div className="page center">
      <h1><em>{ui.saved}</em></h1>
      {saved.length === 0 && <p>{ui.savedEmpty} <Link href="/dishes" className="link">{ui.seeAll}</Link></p>}
      <ul className="cards">{saved.map((id) => <DishCard key={id} recipe={RECIPE[id]} />)}</ul>
    </div>
  );
}
