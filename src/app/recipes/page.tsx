import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

const allRecipes = [
  {
    id: 1,
    name: "Royal Couscous",
    image: "/recipes/couscous.avif",
    time: "45 min",
    difficulty: "Medium",
    rating: 4.9,
    category: "Main Course",
  },
  {
    id: 2,
    name: "Traditional Tagine",
    image: "/recipes/tagine.avif",
    time: "60 min",
    difficulty: "Easy",
    rating: 4.8,
    category: "Main Course",
  },
  {
    id: 3,
    name: "Crispy Bastilla",
    image: "/recipes/bastilla.avif",
    time: "90 min",
    difficulty: "Hard",
    rating: 4.9,
    category: "Appetizer",
  },
  {
    id: 4,
    name: "Warm Hrira Soup",
    image: "/recipes/hrira.avif",
    time: "50 min",
    difficulty: "Easy",
    rating: 4.7,
    category: "Soup",
  },
  {
    id: 5,
    name: "Delicate Roqaq",
    image: "/recipes/roqaq.avif",
    time: "40 min",
    difficulty: "Medium",
    rating: 4.8,
    category: "Dessert",
  },
];

const categories = ["All", "Main Course", "Appetizer", "Soup", "Dessert"];

export default function RecipesPage() {
  return (
    <main className="min-h-screen bg-[#fefdf9]">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff914c]/10 text-[#ff914c] text-sm font-semibold mb-6">
              <span>🍽️</span>
              <span>Recipe Collection</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#171717] mb-6">
              Discover <span className="gradient-text">Amazing</span> Recipes
            </h1>
            <p className="text-lg text-[#171717]/60 max-w-2xl mx-auto">
              Explore our curated collection of delicious recipes from around the world.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-5 py-2 rounded-full font-medium transition-all ${
                  index === 0
                    ? "bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white shadow-lg"
                    : "bg-white text-[#171717]/70 hover:bg-[#fe4c5a]/10 hover:text-[#fe4c5a]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Recipe Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {allRecipes.map((recipe) => (
              <div
                key={recipe.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={recipe.image}
                    alt={recipe.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/90 text-[#171717] text-xs font-semibold backdrop-blur-sm">
                      {recipe.category}
                    </span>
                  </div>

                  {/* Difficulty badge */}
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                        recipe.difficulty === "Easy"
                          ? "bg-green-500/80 text-white"
                          : recipe.difficulty === "Medium"
                          ? "bg-[#ff914c]/80 text-white"
                          : "bg-[#fe4c5a]/80 text-white"
                      }`}
                    >
                      {recipe.difficulty}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#171717] mb-3 group-hover:gradient-text transition-all">
                    {recipe.name}
                  </h3>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4 text-[#171717]/60">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {recipe.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[#ff914c] font-semibold">
                      <span>⭐</span>
                      <span>{recipe.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <div className="glass rounded-3xl p-8 sm:p-12 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-[#171717] mb-4">
                Want access to 10,000+ recipes?
              </h3>
              <p className="text-[#171717]/60 mb-6">
                Join the waitlist and be the first to explore our full recipe collection.
              </p>
              <Link
                href="/waitlist"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-semibold hover:shadow-lg transition-all"
              >
                Join Waitlist
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
