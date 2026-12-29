"use client";
/* eslint-disable @next/next/no-img-element -- small local pictures, already compressed */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import type { Lang } from "@/data/ingredients";
import { update, useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";
import { Footer } from "./Footer";
import { MakeItYours } from "./MakeItYours";
import { Toast } from "./Toast";

const LANGS: [Lang, string, string][] = [["en", "EN", "English"], ["fr", "FR", "Français"], ["ar", "AR", "العربية"]];

export function Shell({ children }: { children: ReactNode }) {
  const { lang, saved, shop, look } = useKitchen();
  const ui = UI[lang];
  const path = usePathname();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = ui.dir;
  }, [lang, ui.dir]);

  useEffect(() => {
    const data = document.documentElement.dataset;
    data.size = look.size;
    for (const key of ["contrast", "calm", "simple"] as const) {
      if (look[key]) data[key] = "";
      else delete data[key];
    }
  }, [look]);

  if (path.endsWith("/cook")) return children;

  const link = (href: string, emoji: string, label: string, count = 0) => (
    <Link href={href} aria-current={path === href ? "page" : undefined}>
      <span aria-hidden="true">{emoji}</span>
      <span>{label}{count > 0 && <b className="count">{count}</b>}</span>
    </Link>
  );

  return (
    <>
      <a className="skip" href="#content">{ui.skip}</a>
      <header className="top">
        <Link href="/" className="logo"><img src="/logo.webp" alt="" /><span dir="ltr">Chef<em>Kit</em></span></Link>
        <nav className="tabs">
          {link("/kitchen", "🥕", ui.kitchen)}
          {link("/dishes", "🔥", ui.dishesNav)}
          {link("/saved", "💜", ui.saved, saved.length)}
          {link("/shopping", "🛒", ui.shopping, shop.length)}
        </nav>
        <div className="top-end">
        <Link href="/#app" className="main app-link">{ui.tryApp}</Link>
        <MakeItYours />
        <div className="langs" role="group" aria-label={ui.language}>
          {LANGS.map(([code, short, name]) => (
            <button key={code} aria-label={`${short}, ${name}`} aria-pressed={lang === code} onClick={() => update({ lang: code })}>{short}</button>
          ))}
        </div>
        </div>
      </header>
      <main id="content" tabIndex={-1}>{children}<Toast /></main>
      <Footer />
    </>
  );
}
