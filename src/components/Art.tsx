"use client";
/* eslint-disable @next/next/no-img-element -- small local pictures, already compressed */

import { useId, type CSSProperties } from "react";
import type { Recipe } from "@/data/recipes";

export const Pic = ({ id }: { id: string }) => <img className="pic" src={`/ingredients/${id}.webp`} alt="" draggable={false} />;

/** A photo, or the main ingredients floating on a warm background. */
export function DishArt({ recipe }: { recipe: Recipe }) {
  if (recipe.photo) {
    return <span className={`art photo${recipe.photo === "vegetable-couscous.webp" ? " cutout" : ""}`}><img src={`/dishes/${recipe.photo}`} alt="" /></span>;
  }
  return (
    <span className="art bouquet" aria-hidden="true">
      {recipe.needs.slice(0, 4).map((need) => <Pic key={need.id} id={need.id} />)}
    </span>
  );
}

/** Shows how much of something is complete. */
export function Ring({ value, width = 5 }: { value: number; width?: number }) {
  const id = useId();
  const r = 50 - width / 2;
  const length = 2 * Math.PI * r;
  return (
    <svg className="ring" viewBox="0 0 100 100" aria-hidden="true">
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#fe4c5a" />
        <stop offset="1" stopColor="#ff914c" />
      </linearGradient>
      <circle cx="50" cy="50" r={r} strokeWidth={width} className="ring-track" />
      <circle
        cx="50" cy="50" r={r} strokeWidth={width} stroke={`url(#${id})`} strokeLinecap="round"
        strokeDasharray={length} strokeDashoffset={length * (1 - Math.min(1, value))} opacity={value > 0 ? 1 : 0}
      />
    </svg>
  );
}

/** The bowl fills up with what the person has. Its ring shows the closest dish. */
export function Bowl({ items, value, label }: { items: string[]; value: number; label: string }) {
  const shown = items.slice(-9);
  const size = shown.length < 2 ? 46 : shown.length < 4 ? 37 : shown.length < 7 ? 31 : 27;
  return (
    <div className="bowl" data-bowl>
      <Ring value={value} width={4} />
      <div className="bowl-in" aria-hidden="true">
        {shown.map((id, i) => {
          const far = shown.length === 1 ? 0 : 8 + 21 * Math.sqrt(i / Math.max(1, shown.length - 1));
          const angle = i * 2.4;
          return (
            <span key={id} style={{ "--x": `${50 + far * Math.cos(angle)}%`, "--y": `${50 + far * Math.sin(angle)}%`, "--s": `${size}%`, "--r": `${((i * 47) % 40) - 20}deg` } as CSSProperties}>
              <Pic id={id} />
            </span>
          );
        })}
      </div>
      <p className={items.length ? "bowl-label" : "bowl-label none"}>{label}</p>
    </div>
  );
}

/** The voice of ChefKit: the soft blob of the original design, now alive. */
export function Orb({ mood }: { mood: "idle" | "listening" | "speaking" }) {
  return (
    <span className={`orb ${mood}`} aria-hidden="true">
      <i /><i />
      <b><Icon name="mic" /></b>
    </span>
  );
}

/** Lets a picture fly into the bowl, so people see where their choice went. */
export function fly(from: Element | null | undefined) {
  const picture = from?.querySelector(".pic");
  const target = document.querySelector("[data-bowl]");
  if (!picture || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches || "calm" in document.documentElement.dataset) return;
  const a = picture.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  if (b.bottom < 0 || b.top > innerHeight) return;
  const copy = picture.cloneNode(true) as HTMLElement;
  Object.assign(copy.style, { position: "fixed", left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, margin: "0", zIndex: "60", pointerEvents: "none" });
  document.body.append(copy);
  const x = b.left + b.width / 2 - a.left - a.width / 2;
  const y = b.top + b.height / 2 - a.top - a.height / 2;
  copy.animate(
    [
      { transform: "none", opacity: 1 },
      { transform: `translate(${x * 0.5}px, ${y * 0.5 - 70}px) scale(1.15) rotate(12deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${x}px, ${y}px) scale(0.5) rotate(28deg)`, opacity: 0.2 },
    ],
    { duration: 620, easing: "cubic-bezier(.3,.7,.3,1)" }
  ).onfinish = () => copy.remove();
}

const ICONS = {
  mic: "M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm6-3a6 6 0 0 1-12 0M12 18v3",
  clock: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  close: "M6 6l12 12M18 6 6 18",
  heart: "M12 20s-7.500-4.600-7.500-10A4.200 4.200 0 0 1 12 7.300 4.200 4.200 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10Z",
  check: "M5 12.500 10 17.500 19.500 7",
  plus: "M12 5v14M5 12h14",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4.500 4.500",
  sliders: "M4 7h9M17 7h3M4 17h3M11 17h9M15 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM9 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  chat: "M20 11.500a7.500 7.500 0 0 1-11 6.600L4 19.500l1.400-4.500A7.500 7.500 0 1 1 20 11.500ZM9 11.500h.01M12.500 11.500h.01M16 11.500h.01",
  hand: "M8 12V5.500a1.500 1.500 0 0 1 3 0V11m0-1V4a1.500 1.500 0 0 1 3 0v7m0-5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-3 0-4.300-1.500-5.500-3.800L3.300 14a1.500 1.500 0 0 1 2.600-1.500L8 15",
  arrow: "M5 12h14M13 6l6 6-6 6",
  home: "M4 11.500 12 5l8 6.500V19a1 1 0 0 1-1 1h-4.500v-5h-5v5H5a1 1 0 0 1-1-1Z",
  leaf: "M5 19c0-9 5-14 14-14 0 9-5 14-14 14Zm0 0 7-7",
  bulb: "M9.500 18h5M10.500 21h3M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0 0 12 3Z",
};
export function Icon({ name, flip }: { name: keyof typeof ICONS; flip?: boolean }) {
  return (
    <svg className={`icon${name === "arrow" ? " turns" : ""}${flip ? " flip" : ""}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}
