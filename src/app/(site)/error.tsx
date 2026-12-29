"use client";

import { useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const ui = UI[useKitchen().lang];
  return <div className="page narrow"><h1>{ui.errorTitle}</h1><p><button className="outline" onClick={reset}>{ui.errorRetry}</button></p></div>;
}
