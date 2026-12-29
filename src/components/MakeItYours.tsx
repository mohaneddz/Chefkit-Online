"use client";

import { useRef, type ReactNode } from "react";
import { PLAIN, update, updateLook, useKitchen, type Look, type TextSize } from "@/lib/store";
import { UI } from "@/lib/text";
import { Icon } from "./Art";

const SIZES: TextSize[] = ["normal", "large", "huge"];

/** Changes how ChefKit looks and is controlled. The page behind shows each change at once. */
export function MakeItYours({ dark }: { dark?: boolean }) {
  const { lang, guide, look } = useKitchen();
  const ui = UI[lang];
  const text = ui.look;
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  const toggle = (key: Exclude<keyof Look, "size">, name: string, about: string) => (
    <button className="toggle" role="switch" aria-checked={look[key]} aria-describedby={`look-${key}`} aria-label={name} onClick={() => updateLook({ [key]: !look[key] })}>
      <span><strong>{name}</strong><small id={`look-${key}`}>{about}</small></span>
      <i aria-hidden="true" />
    </button>
  );
  const group = (title: string, content: ReactNode) => <section><h3>{title}</h3>{content}</section>;

  return (
    <>
      <button className={dark ? "ghost round" : "yours"} aria-label={text.open} title={text.open} onClick={() => dialog.current?.showModal()}><Icon name="sliders" /></button>
      <dialog ref={dialog} className="sheet look" aria-labelledby="look-title" onClick={(event) => event.target === dialog.current && close()}>
        <div className="sheet-in">
          <h2 id="look-title">{text.open}</h2>
          <p>{text.text}</p>
          {group(text.experience, (
            <div className="picks">
              <button aria-pressed={guide} onClick={() => update({ guide: true })}><strong>{text.beginner}</strong><small>{text.beginnerText}</small></button>
              <button aria-pressed={!guide} onClick={() => update({ guide: false })}><strong>{text.expert}</strong><small>{text.expertText}</small></button>
            </div>
          ))}
          {group(text.seeing, (
            <>
              <div className="picks sizes" role="group" aria-label={text.size}>
                {SIZES.map((size) => <button key={size} aria-pressed={look.size === size} onClick={() => updateLook({ size })}><b className={size} aria-hidden="true">{lang === "ar" ? "أ" : "A"}</b><small>{text.sizes[size]}</small></button>)}
              </div>
              {toggle("contrast", text.contrast, text.contrastText)}
              {toggle("calm", text.calm, text.calmText)}
            </>
          ))}
          {group(text.layout, toggle("simple", text.simple, text.simpleText))}
          {group(text.control, <>{toggle("wave", text.wave, text.waveText)}{toggle("flash", text.flash, text.flashText)}</>)}
          <div className="look-end">
            <button className="outline" onClick={() => update({ look: PLAIN, guide: true })}>{text.reset}</button>
            <button className="main" onClick={close}>{ui.done}</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
