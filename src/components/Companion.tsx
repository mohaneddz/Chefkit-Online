"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { INGREDIENT } from "@/data/ingredients";
import type { Recipe } from "@/data/recipes";
import { answer, askOnline, onlineReady, type Situation } from "@/lib/companion";
import { listen, speak, type Command } from "@/lib/speech";
import { useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";
import { Icon, Orb } from "./Art";

interface Message { id: number; question: string; text?: string; from?: "recipe" | "ai" | "none" }

interface Props {
  recipe: Recipe;
  /** Only while cooking. */
  step?: number;
  left?: number;
  onAct?: (command: Command) => void;
  onOpen?: () => void;
  dark?: boolean;
}

/** Answers from the recipe first. The online AI is asked only when the recipe has no answer. */
export function Companion({ recipe, step, left, onAct, onOpen, dark }: Props) {
  const { lang, have, avoid, voice } = useKitchen();
  const ui = UI[lang];
  const text = ui.ask;
  const dialog = useRef<HTMLDialogElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const stop = useRef(() => {});
  const next = useRef(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [ai, setAi] = useState(false);

  useEffect(() => () => stop.current(), []);
  // The braces matter: newer browsers return a promise here, and React would call it as a clean-up.
  useEffect(() => {
    if (dialog.current?.open) end.current?.scrollIntoView({ block: "end" });
  }, [messages, heard]);

  const situation: Situation = { recipe, lang, have, avoid, step, left };
  const say = (reply: string) => {
    stop.current();
    stop.current = speak(reply, lang, voice[lang], () => {});
  };
  const fill = (id: number, reply: Partial<Message>) => setMessages((list) => list.map((x) => (x.id === id ? { ...x, ...reply } : x)));

  const online = async (id: number, question: string, aloud: boolean) => {
    const before = messages.filter((x) => x.text && x.id !== id && x.from !== "none").map((x) => ({ q: x.question, a: x.text! }));
    fill(id, { text: undefined, from: undefined });
    const reply = await askOnline(question, situation, before);
    const shown = "text" in reply ? reply.text : text.problem[reply.problem];
    fill(id, { text: shown, from: "text" in reply ? "ai" : "none" });
    if (aloud && dialog.current?.open) say(shown);
  };

  const ask = (question: string, aloud = false) => {
    if (!question.trim()) return;
    stop.current();
    setDraft("");
    setHeard("");
    const id = next.current++;
    const reply = answer(question, situation);
    setMessages((list) => [...list.slice(-19), { id, question: question.trim(), text: reply?.text, from: reply ? "recipe" : undefined }]);
    if (reply) {
      if (reply.act) onAct?.(reply.act);
      if (aloud && reply.act !== "repeat") say(reply.text);
    } else if (ai) void online(id, question, aloud);
    else {
      fill(id, { text: text.unknown, from: "none" });
      if (aloud) say(text.unknown);
    }
  };

  const talk = () => {
    stop.current();
    if (listening) return setListening(false);
    setListening(true);
    setHeard("");
    let done = false;
    let latest = "";
    const stopListening = listen({
      lang,
      onText: (words, final) => {
        setHeard(words);
        latest = words;
        if (!final || done) return;
        done = true;
        stopListening();
        setListening(false);
        setHeard("");
        ask(words, true);
      },
      onProblem: (problem) => {
        done = true;
        setHeard(ui.problem[problem]);
      },
      onEnd: () => {
        setListening(false);
        if (done) return;
        done = true;
        // Some browsers stop without marking the last words as final.
        if (!latest.trim()) return setHeard(ui.problem.silent);
        setHeard("");
        ask(latest, true);
      },
    });
    stop.current = () => {
      stopListening();
      setListening(false);
    };
  };

  const open = () => {
    onOpen?.();
    void onlineReady().then(setAi);
    dialog.current?.showModal();
  };
  const swappable = recipe.needs.find((need) => !need.extra && INGREDIENT[need.id].swap);
  const ideas = step !== undefined
    ? text.ideasCook
    : text.ideasDish.map((idea, i) => (i ? idea : swappable ? `${idea} ${INGREDIENT[swappable.id].name[lang].toLowerCase()}${lang === "ar" ? "؟" : lang === "fr" ? " ?" : "?"}` : "")).filter(Boolean);

  return (
    <>
      <button className={dark ? "ghost ask-open" : "main ask-open float"} onClick={open}><Icon name="chat" />{text.open}</button>
      <dialog ref={dialog} className="sheet companion" aria-labelledby="ask-title" onClose={() => stop.current()} onClick={(event) => event.target === dialog.current && dialog.current.close()}>
        <div className="companion-in">
          <header>
            <Orb mood={listening ? "listening" : "idle"} />
            <h2 id="ask-title">{text.title}<small>{recipe.name[lang]}{step !== undefined && `, ${ui.stepOf(step + 1, recipe.steps.length)}`}</small></h2>
            <button className="round-close" aria-label={text.close} onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          </header>
          <div className="talk" role="log" aria-label={text.title} tabIndex={0}>
            {!messages.length && <div className="theirs first"><p>{text.hello(recipe.name[lang])}</p></div>}
            {messages.map((x) => (
              <div key={x.id} className="turn">
                <p className="mine"><span className="hidden">{text.you}: </span>{x.question}</p>
                <div className="theirs">
                  <p>{x.text ?? text.thinking}</p>
                  {x.from === "recipe" && <small>{text.fromRecipe}</small>}
                  {x.from === "ai" && <small className="ai">{text.fromAi}</small>}
                  {x.from === "recipe" && ai && <button className="link" onClick={() => void online(x.id, x.question, false)}>{text.tryAi}</button>}
                </div>
              </div>
            ))}
            {(listening || heard) && <p className="mine live">{heard || text.listening}</p>}
            <div ref={end} />
          </div>
          <div className="ideas" role="group" aria-label={text.ideas}>
            {ideas.map((idea) => <button key={idea} onClick={() => ask(idea)}>{idea}</button>)}
          </div>
          <form className="ask-row" onSubmit={(event: FormEvent) => { event.preventDefault(); ask(draft); }}>
            <input type="text" maxLength={300} aria-label={text.hint} placeholder={text.hint} value={draft} onChange={(event) => setDraft(event.target.value)} autoComplete="off" enterKeyHint="send" />
            {draft.trim() && <button type="submit" className="dark">{text.send}</button>}
            <button type="button" className="main" aria-label={text.talk} aria-pressed={listening} onClick={talk}><Icon name="mic" /></button>
          </form>
          <p className="note">{ai && `${text.aiNote} `}{ui.micNote}</p>
        </div>
      </dialog>
    </>
  );
}
