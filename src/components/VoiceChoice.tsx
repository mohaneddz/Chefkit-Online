"use client";

import { useEffect, useState } from "react";
import { isNatural, shortName, voicesFor } from "@/lib/speech";
import { update, useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";

/** Lets people choose the reading voice. The new voice is heard at once. */
export function VoiceChoice({ onChoose }: { onChoose: (name: string) => void }) {
  const { lang, voice } = useKitchen();
  const ui = UI[lang];
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    let active = true;
    const load = () => void voicesFor(lang).then((list) => active && setVoices(list));
    load();
    window.speechSynthesis?.addEventListener?.("voiceschanged", load);
    return () => {
      active = false;
      window.speechSynthesis?.removeEventListener?.("voiceschanged", load);
    };
  }, [lang]);

  if (!voices.length) return null;
  return (
    <div className="voice">
      <label>
        {ui.voice}
        <select
          value={voices.some((x) => x.name === voice[lang]) ? voice[lang] : voices[0].name}
          onChange={(event) => {
            update({ voice: { ...voice, [lang]: event.target.value } });
            onChoose(event.target.value);
          }}
        >
          {voices.map((x) => <option key={x.name} value={x.name}>{shortName(x)}</option>)}
        </select>
      </label>
      {!voices.some(isNatural) && !/Edg\//.test(navigator.userAgent) && <small>{ui.basicVoice}</small>}
    </div>
  );
}
