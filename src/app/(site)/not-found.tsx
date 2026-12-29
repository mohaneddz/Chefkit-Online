"use client";

import Link from "next/link";
import { useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";

export default function NotFound() {
  const ui = UI[useKitchen().lang];
  return <div className="page narrow"><h1>{ui.notFound}</h1><p><Link href="/" className="link">{ui.back}</Link></p></div>;
}
