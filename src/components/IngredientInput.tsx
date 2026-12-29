"use client";

import { useState, type FormEvent } from "react";
import { INGREDIENT } from "@/data/ingredients";
import { readIngredients } from "@/lib/match";
import { useKitchen } from "@/lib/store";
import { joinNames, UI } from "@/lib/text";
import { Icon } from "./Art";

export function IngredientInput({ onAdd, onTalk }: { onAdd: (ids: string[]) => void; onTalk: () => void }) {
  const { lang, have } = useKitchen();
  const ui = UI[lang];
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;
    const { found, unknown } = readIngredients(text);
    const fresh = found.filter((id) => !have.includes(id));
    if (fresh.length) onAdd(fresh);
    const names = joinNames(fresh.map((id) => INGREDIENT[id].name[lang]), lang);
    setMessage([fresh.length ? ui.added(names) : found.length ? ui.already : "", unknown.length ? ui.unknown(joinNames(unknown, lang)) : ""].filter(Boolean).join(" "));
    setText("");
  };

  return (
    <form className="ask" onSubmit={submit}>
      <div className="ask-row">
        <input type="text" aria-label={ui.fieldLabel} placeholder={ui.fieldHint} value={text} onChange={(event) => setText(event.target.value)} autoComplete="off" enterKeyHint="done" />
        {text.trim() && <button type="submit" className="dark">{ui.add}</button>}
        <button type="button" className="main" onClick={onTalk} aria-label={ui.sayHave}><Icon name="mic" /></button>
      </div>
      <p className="note" role="status">{message}</p>
    </form>
  );
}
