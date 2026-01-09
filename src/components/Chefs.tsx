"use client";

import Image from "next/image";

const chefs = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Home Chef",
    image: "/chefs/chef_1.png",
    quote: "ChefKit transformed my kitchen! The AI suggestions are spot-on, and I've discovered so many new recipes.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Food Blogger",
    image: "/chefs/chef_2.png",
    quote: "The recipe database is incredible! Fresh recipes daily from around the world - my audience loves the variety.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Culinary Student",
    image: "/chefs/chef_3.png",
    quote: "Step-by-step guides with voice instructions made learning to cook so much easier and fun.",
    rating: 5,
  },
];

const stats = [
  { value: "50K+", label: "Active Chefs" },
  { value: "1M+", label: "Recipes Cooked" },
  { value: "98%", label: "Happy Users" },
  { value: "4.9", label: "App Store Rating" },
];

export default function Chefs() {
  return (
    <section id="community" className="relative py-24 sm:py-32 bg-[#171717] overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#fe4c5a]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#ff914c]/10 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm font-semibold mb-6 backdrop-blur-sm">
            <span>👨‍🍳</span>
            <span>Our Community</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Loved by <span className="gradient-text">Home Chefs</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-white/60">
            Join thousands of passionate cooks who have transformed their culinary journey with ChefKit.
          </p>
        </div>

        {/* Chef Avatars Stack */}
        <div className="flex justify-center mb-12">
          <div className="flex -space-x-4">
            {chefs.map((chef, index) => (
              <div
                key={chef.id}
                className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-[#171717] overflow-hidden hover:scale-110 hover:z-10 transition-all duration-300"
                style={{ zIndex: chefs.length - index }}
              >
                <Image
                  src={chef.image}
                  alt={chef.name}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
            <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-[#171717] bg-gradient-to-br from-[#fe4c5a] to-[#ff914c] text-white font-bold text-sm sm:text-base">
              +50K
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {chefs.map((chef, index) => (
            <div
              key={chef.id}
              className="group relative"
            >
              {/* Card glow effect on hover */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] rounded-3xl opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-500" />
              
              <div className="relative glass-dark rounded-3xl p-6 sm:p-8 h-full transition-transform duration-500 group-hover:-translate-y-2">
                {/* Quote icon */}
                <div className="absolute top-6 right-6 text-4xl text-white/10">
                  &ldquo;
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: chef.rating }).map((_, i) => (
                    <span key={i} className="text-[#ff914c]">★</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-white/80 leading-relaxed mb-6 text-sm sm:text-base">
                  &ldquo;{chef.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#fe4c5a]/30">
                    <Image
                      src={chef.image}
                      alt={chef.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{chef.name}</h4>
                    <p className="text-sm text-white/50">{chef.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors duration-300"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-white/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
