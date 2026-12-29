"use client";
/* eslint-disable @next/next/no-img-element -- a small local picture, already compressed */

import Link from "next/link";
import { useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";

export function Footer() {
  const ui = UI[useKitchen().lang];
  const column = (title: string, links: [string, string][]) => (
    <div><h2>{title}</h2><ul>{links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>
  );
  return (
    <footer className="foot">
      <div className="foot-in">
        <div>
          <Link href="/" className="logo"><img src="/logo.webp" alt="" /><span dir="ltr">Chef<em>Kit</em></span></Link>
          <p>{ui.footTagline}</p>
        </div>
        <nav aria-label={ui.footNav}>
          {column(ui.footExplore, [["/kitchen", ui.kitchen], ["/dishes", ui.dishesNav], ["/saved", ui.saved], ["/shopping", ui.shopping]])}
          {column(ui.footAbout, [["/#how", ui.footHow], ["/#app", ui.tryApp], ["/app", ui.footAccount], ["/credits", ui.credits], ["/privacy", ui.privacyPolicy], ["/terms", ui.termsOfService]])}
        </nav>
        <div><h2>{ui.footPrivacy}</h2><p>{ui.footPrivacyText}</p></div>
      </div>
      <p className="foot-end">© 2026 {ui.footer}</p>
    </footer>
  );
}
