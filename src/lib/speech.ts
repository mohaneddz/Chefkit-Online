import type { Lang } from "@/data/ingredients";

const CODE: Record<Lang, string> = { en: "en-US", fr: "fr-FR", ar: "ar-DZ" };

interface ResultEvent {
  resultIndex: number;
  results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>;
}
interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: ResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}
type RecognitionClass = new () => Recognition;

const recognitionClass = (): RecognitionClass | undefined => {
  const w = window as unknown as { SpeechRecognition?: RecognitionClass; webkitSpeechRecognition?: RecognitionClass };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

export type SpeechProblem = "unsupported" | "blocked" | "offline";

interface ListenOptions {
  lang: Lang;
  /** Keep listening until stopped. */
  keep?: boolean;
  onText: (text: string, final: boolean) => void;
  onProblem: (problem: SpeechProblem) => void;
  onEnd?: () => void;
}

/** Listens for speech. Returns a function that stops it. */
export function listen({ lang, keep, onText, onProblem, onEnd }: ListenOptions): () => void {
  const Class = recognitionClass();
  if (!Class) {
    onProblem("unsupported");
    onEnd?.();
    return () => {};
  }
  let active = true;
  let restart: ReturnType<typeof setTimeout> | undefined;
  const recognition = new Class();
  recognition.lang = CODE[lang];
  recognition.continuous = !!keep;
  recognition.interimResults = true;
  recognition.onresult = (event) => {
    if (!active) return;
    for (let i = event.resultIndex; i < event.results.length; i++) {
      onText(event.results[i][0].transcript, event.results[i].isFinal);
    }
  };
  recognition.onerror = ({ error }) => {
    if (!active) return;
    const problem = /not-allowed|service|audio-capture/.test(error)
      ? "blocked"
      : error === "network"
        ? "offline"
        : error === "language-not-supported"
          ? "unsupported"
          : null;
    if (!problem) return;
    active = false;
    onProblem(problem);
    onEnd?.();
  };
  recognition.onend = () => {
    if (!active) return;
    // Browsers stop after a silence, so hands-free mode starts again.
    if (keep) restart = setTimeout(() => active && recognition.start(), 300);
    else {
      active = false;
      onEnd?.();
    }
  };
  recognition.start();
  return () => {
    active = false;
    clearTimeout(restart);
    recognition.abort();
  };
}

/** Voices can arrive late, so this waits up to a second for them. */
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  const synth = window.speechSynthesis;
  if (!synth) return Promise.resolve([]);
  const ready = synth.getVoices();
  if (ready.length) return Promise.resolve(ready);
  return new Promise((resolve) => {
    const finish = () => resolve(synth.getVoices());
    synth.addEventListener?.("voiceschanged", finish, { once: true });
    setTimeout(finish, 1000);
  });
}

const FAVOURITES = /\b(Ava|Emma|Jenny|Vivienne|Denise|Amina)\b/;
const score = ({ name, lang }: SpeechSynthesisVoice) =>
  (/natural/i.test(name) ? 100 : 0) +
  (/online|google|siri|premium|enhanced/i.test(name) ? 50 : 0) +
  (/multilingual/i.test(name) ? 10 : 0) +
  (FAVOURITES.test(name) ? 20 : 0) +
  (/zira|julie/i.test(name) ? 3 : 0) +
  (Object.values(CODE).includes(lang) ? 5 : 0);

/** The voices for one language, most natural first. */
export const voicesFor = async (lang: Lang) =>
  (await loadVoices()).filter((voice) => voice.lang.toLowerCase().startsWith(lang)).sort((a, b) => score(b) - score(a));

export const isNatural = (voice: SpeechSynthesisVoice) => score(voice) >= 50;
export const shortName = (voice: SpeechSynthesisVoice) =>
  voice.name.replace(/^(Microsoft|Google)\s+/, "").replace(/\s*(Online|Multilingual|\(Natural\)|- .*)/g, "").trim() || voice.name;

/** Reads text aloud, then calls onDone. Returns a function that stops it. */
export function speak(text: string, lang: Lang, chosen: string | undefined, onDone: (spoken: boolean) => void): () => void {
  let active = true;
  const done = (spoken: boolean) => {
    if (!active) return;
    active = false;
    onDone(spoken);
  };
  void voicesFor(lang).then((voices) => {
    if (!active) return;
    const say = (voice: SpeechSynthesisVoice | undefined) => {
      if (!voice) return done(false);
      const speech = new SpeechSynthesisUtterance(text);
      speech.voice = voice;
      speech.lang = voice.lang;
      speech.rate = 0.96;
      speech.onend = () => done(true);
      // Natural voices need the internet, so fall back to one on the device.
      speech.onerror = () => active && say(voice.localService ? undefined : voices.find((x) => x.localService));
      window.speechSynthesis.speak(speech);
    };
    window.speechSynthesis.cancel();
    say(voices.find((x) => x.name === chosen) ?? voices[0]);
  });
  return () => {
    active = false;
    window.speechSynthesis?.cancel();
  };
}

export type Command = "next" | "back" | "repeat" | "timer" | "stop";
const COMMANDS: [Command, RegExp][] = [
  ["timer", /\btimer\b|minuteur|minuterie|مؤقت/i],
  ["repeat", /\b(repeat|again)\b|r[ée]p[èée]te|encore|[أا]عد|كرر/i],
  ["back", /\b(back|previous)\b|retour|pr[ée]c[ée]dent|رجوع|ارجع|السابق/i],
  ["stop", /\bstop\b|arr[êe]te|توقف/i],
  ["next", /\b(next|done|continue)\b|suivant|continue[rz]?|التالي|تابع/i],
];
export const readCommand = (text: string): Command | null => COMMANDS.find(([, pattern]) => pattern.test(text))?.[0] ?? null;
