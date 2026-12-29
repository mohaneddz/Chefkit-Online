"use client";

import { useRef } from "react";
import { AVOIDS, type Avoid } from "@/data/ingredients";
import { toggleIn, useKitchen } from "@/lib/store";
import { joinNames, UI } from "@/lib/text";
import { Icon } from "./Art";

const EMOJI: Record<Avoid, string> = { meat: "🥩", fish: "🐟", dairy: "🧀", eggs: "🥚", gluten: "🌾", nuts: "🥜" };

/** What this home does not eat. */
export function HomeNeeds() {
  const { lang, avoid } = useKitchen();
  const ui = UI[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const names = joinNames(avoid.map((x) => ui.avoidNames[x as Avoid]), lang);
  return (
    <>
      <button className="needs-open" onClick={() => dialog.current?.showModal()}>
        <Icon name="home" />{avoid.length ? ui.needsSome(names) : ui.needsNone}
      </button>
      <dialog ref={dialog} className="sheet" aria-labelledby="needs-title" onClick={(event) => event.target === dialog.current && dialog.current.close()}>
        <div className="sheet-in">
          <h2 id="needs-title">{ui.needsTitle}</h2>
          <p>{ui.needsText}</p>
          <div className="avoid">
            {AVOIDS.map((x) => (
              <button key={x} aria-pressed={avoid.includes(x)} onClick={() => toggleIn("avoid", x)}>
                <span aria-hidden="true">{EMOJI[x]}</span>{ui.avoidNames[x]}
              </button>
            ))}
          </div>
          <p className="note">{ui.needsWarn}</p>
          <button className="main" onClick={() => dialog.current?.close()}>{ui.done}</button>
        </div>
      </dialog>
    </>
  );
}
