import type { MetadataRoute } from "next";
import { RECIPES } from "@/data/recipes";

const SITE = "https://chefkit-online.vercel.app";
const PAGES = ["", "/kitchen", "/dishes", "/app", "/credits", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...RECIPES.map((recipe) => `/dish/${recipe.id}`)].map((path) => ({ url: `${SITE}${path}` }));
}
