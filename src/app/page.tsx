import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Recipes from "@/components/Recipes";
import Chefs from "@/components/Chefs";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fefdf9]">
      <Navbar />
      <Hero />
      <Features />
      <Recipes />
      <Chefs />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
