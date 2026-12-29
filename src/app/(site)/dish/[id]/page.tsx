import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DishView } from "@/components/DishView";
import { RECIPE, RECIPES } from "@/data/recipes";

type Props = { params: Promise<{ id: string }> };
export const generateStaticParams = () => RECIPES.map(({ id }) => ({ id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: RECIPE[(await params).id]?.name.en };
}

export default async function DishPage({ params }: Props) {
  const recipe = RECIPE[(await params).id];
  if (!recipe) notFound();
  return <DishView recipe={recipe} />;
}
