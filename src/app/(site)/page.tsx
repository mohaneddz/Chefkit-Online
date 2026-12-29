"use client";
/* eslint-disable @next/next/no-img-element -- small local pictures, already compressed */

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { Bowl, DishArt, fly, Icon, Orb, Pic, Ring } from "@/components/Art";
import { DishCard } from "@/components/Dishes";
import { VoiceSheet } from "@/components/VoiceSheet";
import { INGREDIENT } from "@/data/ingredients";
import { RECIPE, RECIPES } from "@/data/recipes";
import { APP_LINK } from "@/lib/app-link";
import { closeness, matchRecipes } from "@/lib/match";
import { speak } from "@/lib/speech";
import { addToKitchen, removeFromKitchen, useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";

/** Left, top and size in percent and rem, close to the original hero. */
const FLOATING: [string, number, number, number][] = [
  ["avocado", 6, 13, 7], ["garlic", 17, 31, 5.5], ["lemon", 4, 46, 5.75], ["chicken_breast", 14, 62, 7], ["basil", 4, 79, 5.5],
  ["onion", 82, 14, 6], ["eggs", 91, 31, 6.25], ["rice", 79, 43, 6.25], ["bell_pepper", 90, 59, 6.5], ["carrot", 80, 77, 6],
];
const DEMO = RECIPE["hrira"];

export default function HomePage() {
  const { lang, have, soon, avoid, voice } = useKitchen();
  const ui = UI[lang];
  const [talking, setTalking] = useState(false);
  const [step, setStep] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const rail = useRef<HTMLUListElement>(null);
  const stop = useRef(() => {});
  useEffect(() => () => stop.current(), []);

  const [first] = matchRecipes(have, soon, avoid);
  const ready = first && !first.missing.length;

  const pick = (id: string) => (event: MouseEvent<HTMLButtonElement>) => {
    if (have.includes(id)) removeFromKitchen([id]);
    else {
      fly(event.currentTarget);
      addToKitchen([id]);
    }
  };
  const slide = (way: number) => rail.current?.scrollBy({ left: way * (ui.dir === "rtl" ? -1 : 1) * rail.current.clientWidth * 0.8, behavior: "smooth" });
  const read = (to: number) => {
    stop.current();
    setStep(to);
    setSpeaking(true);
    stop.current = speak(DEMO.steps[to].text[lang], lang, voice[lang], () => setSpeaking(false));
  };

  return (
    <>
      <section className="hero">
        <i className="blob one" /><i className="blob two" />
        <div className="floating">
          {FLOATING.map(([id, x, y, size], i) => (
            <button key={id} aria-pressed={have.includes(id)} onClick={pick(id)} style={{ "--x": `${x}%`, "--y": `${y}%`, "--size": `${size}rem`, "--wait": `${-i * 1.3}s` } as CSSProperties}>
              <Pic id={id} /><span>{INGREDIENT[id].name[lang]}</span>
            </button>
          ))}
        </div>
        <div className="hero-text">
          <p className="pill glass"><i className="dot" />{ui.badge} <span aria-hidden="true">✨</span></p>
          <h1>{ui.hero1} <em>{ui.hero2}</em></h1>
          <p className="lead">{ui.heroText}</p>
          <div className="actions">
            <button className="main big" onClick={() => setTalking(true)}><Icon name="mic" />{ui.sayHave}</button>
            <Link href="/kitchen" className="outline big">{ui.openKitchen}</Link>
          </div>
          <a href="#app" className="link hero-app">{ui.tryApp}</a>
          <div className="tray glass">
            <Bowl items={have} value={closeness(first)} label="" />
            <p role="status">{!have.length ? ui.tray : ready ? ui.trayReady(first.recipe.name[lang]) : ui.trayNone}</p>
            {ready && <Link href={`/dish/${first.recipe.id}`} className="dark" aria-label={first.recipe.name[lang]}><Icon name="arrow" /></Link>}
          </div>
        </div>
      </section>

      <section className="band" id="how">
        <p className="pill coral"><span aria-hidden="true">🚀</span> {ui.how}</p>
        <h2>{ui.howTitle[0]}<em>{ui.howTitle[1]}</em></h2>
        <ul className="features">
          <li>
            <div className="scene"><span className="dish-thumb"><Ring value={1} width={6} /><DishArt recipe={RECIPE["chakchouka"]} /></span><i>{["eggs", "tomato", "bell_pepper", "onion"].map((id) => <Pic key={id} id={id} />)}</i></div>
            <h3><b className="tile a"><Icon name="bulb" /></b>{ui.f1[0]}</h3><p>{ui.f1[1]}</p>
          </li>
          <li>
            <div className="scene">
              {["tomato", "spinach"].map((id) => <span key={id} className="chip soon"><Icon name="clock" /><Pic id={id} />{INGREDIENT[id].name[lang]}</span>)}
            </div>
            <h3><b className="tile b"><Icon name="leaf" /></b>{ui.f2[0]}</h3><p>{ui.f2[1]}</p>
          </li>
          <li>
            <div className="scene"><Orb mood="speaking" /><span className="bubble">“{ui.next}”</span></div>
            <h3><b className="tile a"><Icon name="mic" /></b>{ui.f3[0]}</h3><p>{ui.f3[1]}</p>
          </li>
        </ul>
      </section>

      <section className="band rail-band">
        <p className="pill orange"><span aria-hidden="true">🍽️</span> {ui.collection}</p>
        <h2>{ui.explore[0]}<em>{ui.explore[1]}</em>{ui.explore[2]}</h2>
        <p className="lead">{ui.exploreText}</p>
        <div className="rail-wrap">
          <button className="rail-go" aria-label={ui.scrollBack} onClick={() => slide(-1)}><Icon name="arrow" flip /></button>
          <ul className="rail" ref={rail}>{RECIPES.slice(0, 9).map((recipe) => <DishCard key={recipe.id} recipe={recipe} />)}</ul>
          <button className="rail-go" aria-label={ui.scrollNext} onClick={() => slide(1)}><Icon name="arrow" /></button>
        </div>
        <Link href="/dishes" className="outline">{ui.seeAll}<Icon name="arrow" /></Link>
      </section>

      <section className="night">
        <div>
          <p className="pill smoke"><span aria-hidden="true">👩‍🍳</span> {ui.darkBadge}</p>
          <h2>{ui.darkTitle[0]}<em>{ui.darkTitle[1]}</em></h2>
          <p className="lead">{ui.darkText}</p>
          <Link href={`/dish/${DEMO.id}/cook`} className="outline light">{ui.tryCook}<Icon name="arrow" /></Link>
        </div>
        <div className="demo">
          <span className="demo-photo"><DishArt recipe={DEMO} /></span>
          <p className="facts">{DEMO.name[lang]} · {ui.stepOf(step + 1, DEMO.steps.length)}</p>
          <p className="demo-step" role="status">{DEMO.steps[step].text[lang]}</p>
          <Orb mood={speaking ? "speaking" : "idle"} />
          <div className="says">
            <button disabled={step === 0} onClick={() => read(step - 1)}>“{ui.previous}”</button>
            <button onClick={() => read(step)}>“{ui.repeat}”</button>
            <button disabled={step === DEMO.steps.length - 1} onClick={() => read(step + 1)}>“{ui.next}”</button>
          </div>
        </div>
      </section>

      <section className="last" id="app">
        <div className="last-text">
          <p className="pill app-pill"><span aria-hidden="true">📱</span> {ui.tryApp}</p>
          <h2>{ui.ctaTitle}</h2>
          <p>{ui.appText}</p>
          <div className="actions">
            <Link href="/kitchen" className="white">{ui.tryWeb}<Icon name="arrow" /></Link>
            {APP_LINK && <a href={APP_LINK} className="dark big">{ui.getApp}</a>}
          </div>
          {!APP_LINK && <p className="app-soon">{ui.appSoon}</p>}
        </div>
        <div className="phones" aria-hidden="true"><img src="/app/kitchen.webp" alt="" loading="lazy" /><img src="/app/cook.webp" alt="" loading="lazy" /></div>
      </section>
      {talking && <VoiceSheet onClose={() => setTalking(false)} />}
    </>
  );
}
