import type { Text } from "./ingredients";

export interface Need {
  id: string;
  qty: Text;
  /** Nice to have: not counted as missing. */
  extra?: boolean;
}

export interface Step {
  text: Text;
  /** Extra help, shown and read in "Guide me". */
  tip?: Text;
  minutes: number;
  /** The food cooks or rests alone, so a timer is offered. */
  wait?: boolean;
}

export interface Recipe {
  id: string;
  name: Text;
  about: Text;
  level: 1 | 2 | 3;
  serves: number;
  photo?: string;
  /** "dz" is Algerian, "sweet" is a dessert or sweet breakfast. */
  tags?: ("dz" | "sweet")[];
  needs: Need[];
  steps: Step[];
}

export const t = (en: string, fr: string, ar: string): Text => ({ en, fr, ar });
export const n = (id: string, en: string, fr: string, ar: string, extra?: boolean): Need => ({ id, qty: t(en, fr, ar), extra });
export const s = (minutes: number, text: Text, tip?: Text, wait?: boolean): Step => ({ minutes, text, tip, wait });

export const CHICKEN_DONE = t(
  "Cut the thickest piece open. It is ready when no pink is left inside.",
  "Coupez le morceau le plus épais. Il est prêt quand il n'y a plus de rose à l'intérieur.",
  "اقطع أسمك قطعة. تكون جاهزة عندما لا يبقى أي لون وردي في الداخل."
);
export const BOIL = t(
  "Boiling means big bubbles that do not stop when you stir.",
  "L'eau bout quand de grosses bulles continuent même si vous remuez.",
  "يغلي الماء عندما تستمر الفقاعات الكبيرة حتى مع التحريك."
);
export const SOFT_ONION = t(
  "The onion is ready when it looks see-through, not brown.",
  "L'oignon est prêt quand il devient transparent, pas brun.",
  "يصبح البصل جاهزًا عندما يصير شفافًا وليس بنيًا."
);
