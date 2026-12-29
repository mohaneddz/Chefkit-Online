"use client";

import { update, useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";

export function GuideSwitch() {
  const { lang, guide } = useKitchen();
  const ui = UI[lang];
  return (
    <div className="switch" role="group" aria-label={ui.detail}>
      <button aria-pressed={guide} onClick={() => update({ guide: true })}>{ui.guideOn}</button>
      <button aria-pressed={!guide} onClick={() => update({ guide: false })}>{ui.guideOff}</button>
    </div>
  );
}
