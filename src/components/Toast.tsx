"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { RECIPE } from "@/data/recipes";
import { hideToast, toggleSaved, useKitchen, useToast } from "@/lib/store";
import { UI } from "@/lib/text";
import { Icon } from "./Art";

const SECONDS = 7;

/** A short message after a successful action. It waits while someone points at it or has the focus inside. */
export function Toast() {
  const { lang } = useKitchen();
  const ui = UI[lang];
  const toast = useToast();
  const path = usePathname();
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!toast || held) return;
    const timer = setTimeout(hideToast, SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [toast, held]);
  useEffect(() => hideToast, [path]);

  const close = () => {
    setHeld(false);
    hideToast();
    document.getElementById("content")?.focus({ preventScroll: true });
  };

  return (
    <div className="toast-area" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      {/* Always on the page, so that screen readers notice when the text changes. */}
      <p role="status" className="hidden">{toast && (toast.kind === "shop" ? ui.toastShop(toast.count) : ui[toast.kind === "saved" ? "toastSaved" : "toastRemoved"](RECIPE[toast.id].name[lang]))}</p>
      {toast && (
        <div className="toast" key={toast.key}>
          <b className="got"><Icon name="check" /></b>
          <span aria-hidden="true">{toast.kind === "shop" ? ui.toastShop(toast.count) : ui[toast.kind === "saved" ? "toastSaved" : "toastRemoved"](RECIPE[toast.id].name[lang])}</span>
          {toast.kind === "removed"
            ? <button className="toast-go" onClick={() => toggleSaved(toast.id)}>{ui.undo}</button>
            : <Link className="toast-go" href={toast.kind === "saved" ? "/saved" : "/shopping"}>{toast.kind === "saved" ? ui.toastSeeSaved : ui.toastSeeShop}</Link>}
          <button className="toast-close" aria-label={ui.toastClose} onClick={close}><Icon name="close" /></button>
        </div>
      )}
    </div>
  );
}
