"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { INGREDIENT } from "@/data/ingredients";
import { totalMinutes, type Recipe } from "@/data/recipes";
import { readIngredients } from "@/lib/match";
import { afterWakeWord, answer, askOnline, isQuestion, onlineReady, termsIn } from "@/lib/companion";
import { listen, readCommand, speak, type Command } from "@/lib/speech";
import { removeFromKitchen, updateLook, useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";
import { DishArt, Icon, Orb, Pic, Ring } from "./Art";
import { Companion } from "./Companion";
import { GuideSwitch } from "./GuideSwitch";
import { MakeItYours } from "./MakeItYours";
import { VoiceChoice } from "./VoiceChoice";
import { WaveControl } from "./WaveControl";

interface Timer { step: number; end: number; rang: boolean }

function beep() {
  try {
    const audio = new AudioContext();
    [0, 0.35, 0.7].forEach((at) => {
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.frequency.value = 880;
      volume.gain.setValueAtTime(0.2, audio.currentTime + at);
      volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + at + 0.25);
      tone.connect(volume).connect(audio.destination);
      tone.start(audio.currentTime + at);
      tone.stop(audio.currentTime + at + 0.25);
    });
    setTimeout(() => void audio.close(), 1500);
  } catch {
    // The message on screen still says that time is up.
  }
}

const clock = (ms: number) => {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

/** Cooking words in this step, with their meaning, for beginners. */
function Words({ text }: { text: string }) {
  const { lang } = useKitchen();
  const ui = UI[lang];
  const [open, setOpen] = useState("");
  const words = termsIn(text);
  if (!words.length) return null;
  return (
    <div className="words">
      {words.map(({ id }) => <button key={id} aria-expanded={open === id} onClick={() => setOpen(open === id ? "" : id)}>{ui.ask.means(ui.terms[id])}</button>)}
      <p role="status">{words.find((x) => x.id === open)?.text[lang]}</p>
    </div>
  );
}

export function CookView({ recipe }: { recipe: Recipe }) {
  const { lang, guide, have, avoid, voice, look } = useKitchen();
  const ui = UI[lang];
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [hands, setHands] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [round, setRound] = useState(0);
  const [status, setStatus] = useState("");
  const [timers, setTimers] = useState<Timer[]>([]);
  const [now, setNow] = useState(0);
  const [used, setUsed] = useState<string[]>([]);
  const [reply, setReply] = useState("");
  const [flashing, setFlashing] = useState(false);
  const asked = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const stopSample = useRef(() => {});

  const last = recipe.steps.length;
  const step = recipe.steps[index];
  const ended = !step;

  const go = (to: number) => {
    moved.current = true;
    if (hands) setSpeaking(true);
    asked.current++;
    setReply("");
    setIndex(Math.min(last, Math.max(0, to)));
  };
  const startTimer = (at: number) => {
    const start = Date.now();
    setNow(start);
    setTimers((list) => [...list.filter((x) => x.step !== at), { step: at, end: start + recipe.steps[at].minutes * 60_000, rang: false }]);
  };

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [index]);

  // Keeps the screen on while cooking, where the browser allows it.
  useEffect(() => {
    let lock: WakeLockSentinel | undefined;
    let left = false;
    const ask = () => {
      if (document.visibilityState !== "visible") return;
      navigator.wakeLock?.request("screen").then((x) => (left ? void x.release() : (lock = x)), () => {});
    };
    ask();
    document.addEventListener("visibilitychange", ask);
    return () => {
      left = true;
      document.removeEventListener("visibilitychange", ask);
      void lock?.release();
    };
  }, []);

  const tick = useEffectEvent(() => {
    const time = Date.now();
    setNow(time);
    if (timers.some((x) => !x.rang && x.end <= time)) {
      beep();
      navigator.vibrate?.([400, 200, 400]);
      setFlashing(look.flash);
      setTimers(timers.map((x) => (x.end <= time ? { ...x, rang: true } : x)));
    }
  });
  const running = timers.some((x) => !x.rang);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [running]);

  const timer = timers.find((x) => x.step === index);
  const situation = { recipe, lang, have, avoid, step: ended ? undefined : index, left: timer ? Math.max(0, timer.end - now) : undefined };

  /** Shows an answer and reads it aloud. Then hands-free mode listens again. */
  const read = (text: string) => {
    setReply(text);
    setSpeaking(true);
    setRound((x) => x + 1);
  };
  const askAi = async (question: string) => {
    const mine = ++asked.current;
    if (!(await onlineReady())) return read(ui.ask.unknown);
    setStatus(ui.ask.thinking);
    const result = await askOnline(question, situation, []);
    // The person may have moved on while waiting.
    if (mine === asked.current) read("text" in result ? `${result.text} (${ui.ask.fromAi})` : ui.ask.problem[result.problem]);
  };
  // In hands-free mode the step is read again with the new voice by itself.
  const hearVoice = (name: string | undefined) => {
    if (hands || !step) return;
    stopSample.current();
    stopSample.current = speak(step.text[lang], lang, name, () => {});
  };
  const perform = (command: Command) => {
    if (command === "next") go(index + 1);
    else if (command === "back") go(index - 1);
    else if (command === "repeat") {
      setReply("");
      if (hands) {
        setSpeaking(true);
        setRound((x) => x + 1);
      } else hearVoice(voice[lang]);
    } else if (command === "timer" && step?.wait) {
      startTimer(index);
      setStatus(ui.timerSet(step.minutes));
    } else if (command === "stop") setHands(false);
  };

  const obey = useEffectEvent((heard: string) => {
    setStatus(ui.heard(heard.trim()));
    const called = afterWakeWord(heard);
    const words = called ?? heard;
    const command = isQuestion(words) ? null : readCommand(words);
    if (command) return perform(command);
    // Kitchen chat is ignored: only questions, or sentences that start with "Chef", get an answer.
    if (!words || (called === null && !isQuestion(words))) return;
    const found = answer(words, situation);
    if (found?.act) perform(found.act);
    else if (found) read(found.text);
    else if (called !== null) void askAi(words);
  });

  // Hands-free: read the step first, then listen, so the page does not hear itself.
  useEffect(() => {
    if (!hands || !step) return;
    let stopListening = () => {};
    const text = reply || [step.text[lang], guide && step.tip?.[lang]].filter(Boolean).join(" ");
    const stopSpeaking = speak(text, lang, voice[lang], (spoken) => {
      setSpeaking(false);
      setStatus(`${spoken ? "" : `${ui.noVoice} `}${ui.sayThis} ${ui.ask.hands}`);
      stopListening = listen({
        lang,
        keep: true,
        onText: (heard, final) => final && obey(heard),
        onProblem: (problem) => {
          setStatus(ui.problem[problem]);
          setHands(false);
        },
      });
    });
    return () => {
      stopSpeaking();
      stopListening();
    };
  }, [hands, step, round, reply, lang, guide, voice, ui]);

  const toggleHands = () => {
    stopSample.current();
    setStatus(hands ? "" : ui.reading);
    setSpeaking(!hands);
    setReply("");
    setHands(!hands);
  };
  useEffect(() => () => stopSample.current(), []);
  const total = totalMinutes(recipe);

  // Only what this step mentions, with its amount, so nobody has to go back and look.
  const mentioned = step ? readIngredients(step.text[lang]).found : [];
  const stepNeeds = recipe.needs.filter((need) => mentioned.includes(need.id));
  const passed = recipe.steps.slice(0, index).reduce((sum, x) => sum + x.minutes, 0);
  const ring = timer && step ? Math.max(0, (timer.end - now) / (step.minutes * 60_000)) : ended ? 1 : passed / total;

  return (
    <main className="cook" id="content">
      <header>
        <Link href={`/dish/${recipe.id}`} className="ghost"><Icon name="close" />{ui.exit}</Link>
        <p>{recipe.name[lang]}</p>
        <div className="cook-tools"><GuideSwitch /><MakeItYours dark /></div>
      </header>

      <ol className="timeline" aria-label={ui.timeline}>
        {recipe.steps.map((x, i) => (
          <li key={i} style={{ flexGrow: Math.max(x.minutes, total / 14) }}>
            <button
              className={`${x.wait ? "wait" : ""}${i < index ? " past" : ""}`}
              aria-current={i === index ? "step" : undefined}
              aria-label={`${ui.stepOf(i + 1, last)}, ${ui.minutes(x.minutes)}${x.wait ? `, ${ui.waitStep}` : ""}`}
              onClick={() => go(i)}
            />
            <span aria-hidden="true">{x.minutes}</span>
          </li>
        ))}
      </ol>

      <div className="stage">
        <section className="cook-step" key={index}>
          {ended ? (
            <>
              <h1 ref={heading} tabIndex={-1}><em>{ui.enjoy}</em></h1>
              {recipe.needs.some((need) => have.includes(need.id)) && <p>{ui.usedUp}</p>}
              <div className="used">
                {recipe.needs.filter((need) => have.includes(need.id)).map(({ id }) => (
                  <button key={id} aria-pressed={used.includes(id)} onClick={() => setUsed(used.includes(id) ? used.filter((x) => x !== id) : [...used, id])}>
                    <Pic id={id} />{INGREDIENT[id].name[lang]}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <h1 ref={heading} tabIndex={-1}>
                <small>{ui.stepOf(index + 1, last)}</small>
                {step.text[lang]}
              </h1>
              {stepNeeds.length > 0 && (
                <ul className="step-needs">
                  {stepNeeds.map((need) => <li key={need.id}><Pic id={need.id} /><span>{INGREDIENT[need.id].name[lang]}<small>{need.qty[lang]}</small></span></li>)}
                </ul>
              )}
              {guide && step.tip && <p className="tip"><Icon name="bulb" />{step.tip[lang]}</p>}
              {guide && <Words text={step.text[lang]} />}
              {reply && <p className="reply"><Icon name="chat" />{reply}</p>}
              {step.wait && !timer && (
                <button className="timer-start" onClick={() => startTimer(index)}><Icon name="clock" />{ui.startTimer(step.minutes)}</button>
              )}
            </>
          )}
        </section>
        {look.wave && !ended ? <WaveControl onNext={() => go(index + 1)} onBack={() => go(index - 1)} onTimer={step.wait && !timer ? () => startTimer(index) : undefined} /> : <div className={timer ? "plate timing" : "plate"} aria-hidden="true">
          <Ring value={ring} width={3} />
          <DishArt recipe={recipe} />
          {timer && !timer.rang && <b dir="ltr">{clock(timer.end - now)}</b>}
        </div>}
      </div>

      {flashing && <div className="flash" aria-hidden="true" onAnimationEnd={() => setFlashing(false)} />}
      <div className="dock">
        {timers.length > 0 && (
          <ul className="timers">
            {timers.map((x) => (
              <li key={x.step} className={x.rang ? "rang" : ""}>
                <span>{x.rang ? ui.timeUp(x.step + 1) : ui.timerFor(x.step + 1)}</span>
                {!x.rang && <b dir="ltr">{clock(x.end - now)}</b>}
                <button aria-label={x.rang ? undefined : ui.cancelTimer(x.step + 1)} onClick={() => setTimers(timers.filter((y) => y !== x))}>
                  {x.rang ? ui.dismiss : <Icon name="close" />}
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="hidden" role="alert">{timers.filter((x) => x.rang).map((x) => ui.timeUp(x.step + 1)).join(". ")}</p>
        <p className="heard" role="status">{!ended && status}</p>
        <div className="controls">
          <button className="ghost" disabled={index === 0} onClick={() => go(index - 1)}>{ui.previous}</button>
          {!ended && (
            <button className="hands" aria-pressed={hands} onClick={toggleHands}>
              <Orb mood={!hands ? "idle" : speaking ? "speaking" : "listening"} />
              <span>{hands ? ui.handsOn : ui.handsFree}</span>
            </button>
          )}
          {ended ? (
            <button className="main big" onClick={() => { removeFromKitchen(used); router.push("/kitchen"); }}>{used.length ? ui.updateKitchen : ui.back}</button>
          ) : (
            <button className="main big" onClick={() => go(index + 1)}>{index === last - 1 ? ui.finish : ui.next}</button>
          )}
        </div>
        <div className="extras">
          <Companion dark recipe={recipe} step={situation.step} left={situation.left} onAct={perform} onOpen={() => { setHands(false); setStatus(""); }} />
          {!ended && <button className="ghost" aria-pressed={look.wave} onClick={() => updateLook({ wave: !look.wave })}><Icon name="hand" />{ui.wave.on}</button>}
          {!ended && <VoiceChoice onChoose={hearVoice} />}
        </div>
      </div>
    </main>
  );
}
