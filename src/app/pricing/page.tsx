"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const plans = [
    {
        name: "Free",
        price: "$0",
        description: "Perfect for casual home cooks",
        features: [
            "Access to basic recipes",
            "AI Ingredient Scanner (Limited)",
            "Personal Cookbook",
            "Contains Ads"
        ],
        buttonText: "Get Started",
        highlight: false
    },
    {
        name: "Pro",
        price: "$4.99",
        period: "/mo",
        description: "Best for food enthusiasts",
        features: [
            "No Ads",
            "Unlimited AI Uses",
            "Smarter Meal Planning",
        ],
        buttonText: "Upgrade to Pro",
        highlight: true
    },
    {
        name: "Chef Pro",
        price: "$9.99",
        period: "/mo",
        description: "For professional creators",
        features: [
            "Promoted Recipes",
            "Verified Chef Badge",
            "Advanced Analytics",
            "Priority Support",
        ],
        buttonText: "Become a Pro Chef",
        highlight: false
    }
];

export default function PricingPage() {
    return (
        <main className="min-h-screen bg-[#fefdf9]">
            <Navbar />

            <section className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff914c]/10 text-[#ff914c] text-sm font-semibold mb-6">
                            <span>✨</span>
                            <span>Pricing Plans</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold text-[#171717] mb-6">
                            Choose the perfect <span className="gradient-text">plan for you</span>
                        </h1>
                        <p className="text-lg text-[#171717]/60 max-w-2xl mx-auto">
                            Whether you&apos;re cooking for fun or building your culinary brand, we have a plan that fits.
                        </p>
                    </div>

                    {/* Pricing Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {plans.map((plan, index) => (
                            <div
                                key={index}
                                className={`relative flex flex-col p-8 rounded-3xl transition-all duration-300 ${plan.highlight
                                    ? "bg-[#171717] text-white scale-105 shadow-2xl z-10"
                                    : "glass text-[#171717] hover:scale-105"
                                    }`}
                            >
                                {plan.highlight && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                                        Most Popular
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-bold">{plan.price}</span>
                                        {plan.period && <span className={plan.highlight ? "text-white/60" : "text-[#171717]/50"}>{plan.period}</span>}
                                    </div>
                                    <p className={`mt-4 text-sm ${plan.highlight ? "text-white/60" : "text-[#171717]/60"}`}>
                                        {plan.description}
                                    </p>
                                </div>

                                <ul className="flex-1 space-y-4 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm">
                                            <span className="text-[#fe4c5a] mt-0.5">✓</span>
                                            <span className={plan.highlight ? "text-white/80" : "text-[#171717]/80"}>
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/waitlist"
                                    className={`w-full py-4 rounded-2xl font-bold text-center transition-all ${plan.highlight
                                        ? "bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white hover:shadow-[0_0_30px_rgba(254,76,90,0.4)]"
                                        : "bg-[#171717]/5 text-[#171717] hover:bg-[#171717]/10"
                                        }`}
                                >
                                    {plan.buttonText}
                                </Link>
                            </div>
                        ))}
                    </div>

                    {/* FAQ Mini */}
                    <div className="mt-20 text-center">
                        <p className="text-[#171717]/60 mb-4">Have more questions?</p>
                        <Link href="/support" className="text-[#fe4c5a] font-semibold hover:underline">
                            Visit our Support Center →
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
