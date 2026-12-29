"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { INGREDIENT } from "@/data/ingredients";
import { isRemoval, matchRecipes, readIngredients } from "@/lib/match";
import { listen } from "@/lib/speech";
import { addToKitchen, removeFromKitchen, useKitchen } from "@/lib/store";
import { joinNames, UI } from "@/lib/text";
import { Icon, Orb, Pic } from "./Art";

/** Listens until the person is done and shows each ingredient as it is understood. */
export function VoiceSheet({ onClose }: { onClose: () => void }) {
  const { lang, have, soon, avoid } = useKitchen();
  const ui = UI[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const [heard, setHeard] = useState("");
  const [message, setMessage] = useState("");
  const [problem, setProblem] = useState("");
  const ready = matchRecipes(have, soon, avoid).filter((m) => !m.missing.length);

  const understand = useEffectEvent((sentence: string) => {
    setHeard(sentence);
    const { found, unknown } = readIngredients(sentence);
    const names = (ids: string[]) => joinNames(ids.map((id) => INGREDIENT[id].name[lang]), lang);
    if (isRemoval(sentence)) {
      const gone = found.filter((id) => have.includes(id));
      removeFromKitchen(gone);
      setMessage(gone.length ? ui.removed(names(gone)) : "");
      return;
    }
    const fresh = found.filter((id) => !have.includes(id));
    addToKitchen(fresh);
    setMessage([fresh.length ? ui.added(names(fresh)) : found.length ? ui.already : "", unknown.length ? ui.unknown(joinNames(unknown, lang)) : ""].filter(Boolean).join(" "));
  });

  useEffect(() => {
    dialog.current?.showModal();
    return listen({
      lang,
      keep: true,
      onText: (text, final) => (final ? understand(text) : setHeard(text)),
      onProblem: (kind) => setProblem(UI[lang].problem[kind]),
    });
  }, [lang]);

  return (
    <dialog ref={dialog} className="sheet" aria-labelledby="sheet-title" onClose={onClose} onClick={(event) => event.target === dialog.current && dialog.current.close()}>
      <div className="sheet-in">
        <Orb mood={problem ? "idle" : "listening"} />
        <h2 id="sheet-title">{ui.sheetTitle}</h2>
        <p className="heard" lang={lang}>{heard ? `“${heard.trim()}”` : problem ? "" : ui.listening}</p>
        <p role="status" className={problem ? "sheet-problem" : ""}>{problem || message || ui.sheetHint}</p>
        {have.length > 0 && (
          <ul className="sheet-items">
            {have.map((id) => <li key={id}><Pic id={id} />{INGREDIENT[id].name[lang]}</li>)}
          </ul>
        )}
        {ready.length > 0 && <p className="sheet-ready"><Icon name="check" />{ui.trayReady(ready[0].recipe.name[lang])}</p>}
        <button className="main" onClick={() => dialog.current?.close()}>{ui.done}</button>
        <p className="note">{ui.micNote}</p>
      </div>
    </dialog>
  );
}
