"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon, Pic } from "@/components/Art";
import { INGREDIENT } from "@/data/ingredients";
import { addToKitchen, removeFromShop, useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";

export default function ShoppingPage() {
  const { lang, shop } = useKitchen();
  const ui = UI[lang];
  const [message, setMessage] = useState("");
  return (
    <div className="page narrow">
      <h1><em>{ui.shopping}</em></h1>
      {shop.length === 0 ? <p>{ui.shopEmpty} <Link href="/kitchen" className="link">{ui.back}</Link></p> : <p>{ui.shopHint}</p>}
      <p className="note" role="status">{message}</p>
      <ul className="shop">
        {shop.map((id) => {
          const name = INGREDIENT[id].name[lang];
          return (
            <li key={id}>
              <label>
                <input type="checkbox" checked={false} onChange={() => { addToKitchen([id]); setMessage(ui.bought(name)); }} />
                <Pic id={id} />{name}
              </label>
              <button aria-label={ui.remove(name)} onClick={() => { removeFromShop(id); setMessage(""); }}><Icon name="close" /></button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
