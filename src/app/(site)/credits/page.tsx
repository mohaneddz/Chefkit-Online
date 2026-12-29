"use client";

import { CREDITS } from "@/data/credits";
import { RECIPE, RECIPES } from "@/data/recipes";
import { useKitchen } from "@/lib/store";
import { joinNames, UI } from "@/lib/text";

export default function CreditsPage() {
  const { lang } = useKitchen();
  const ui = UI[lang];
  const old = RECIPES.filter((r) => r.photo && !CREDITS.some((c) => c.dish === r.id)).map((r) => r.name[lang]);
  return (
    <div className="page narrow">
      <h1><em>{ui.credits}</em></h1>
      <p>{ui.creditsText}</p>
      <ul className="credits">
        {CREDITS.map((c) => (
          <li key={c.dish}>
            <strong>{RECIPE[c.dish].name[lang]}</strong>
            <span dir="ltr"><a className="link" href={c.page}>{c.title}</a>, {c.by}, {c.licenceUrl ? <a className="link" href={c.licenceUrl}>{c.licence}</a> : c.licence}</span>
          </li>
        ))}
      </ul>
      <p className="note">{ui.creditsOld} {joinNames(old, lang)}</p>
    </div>
  );
}
