"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const footerLinks = {
    product: [
        { label: "Try Live Web App ✨", href: "/app" },
        { label: "Features", href: "/#features" },
        { label: "Recipes", href: "/recipes" },
        { label: "Pricing", href: "/#pricing" },
        { label: "Download", href: "/waitlist" },
    ],
    support: [
        { label: "Support Center", href: "/support" },
        { label: "Legal & Privacy", href: "/legal" },
    ],
};

export default function Footer() {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail("");
    };
    return (
        <footer className="relative bg-[#fefdf9] pt-20 pb-8 overflow-hidden z-0">
            {/* Top border accent */}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main footer content */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12 mb-12">
                    {/* Brand column */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-6 group">
                            <Image src="/icon.png" alt="Logo" width={40} height={40} className="mb-2" />
                            <span className="text-xl font-bold text-[#171717]">
                                Chef<span className="gradient-text">Kit</span>
                            </span>
                        </Link>
                        <p className="text-[#171717]/60 text-sm leading-relaxed mb-6">
                            Your AI-powered kitchen companion. Cook smarter, eat better, live healthier.
                        </p>
                        {/* Social links */}
                    </div>

                    {/* Product links */}
                    <div>
                        <h4 className="font-semibold text-[#171717] mb-4">Product</h4>
                        <ul className="space-y-3">
                            {footerLinks.product.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[#171717]/60 hover:text-[#fe4c5a] transition-colors duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support links */}
                    <div>
                        <h4 className="font-semibold text-[#171717] mb-4">Support</h4>
                        <ul className="space-y-3">
                            {footerLinks.support.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[#171717]/60 hover:text-[#fe4c5a] transition-colors duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-8 border-t border-[#171717]/10 mb-8">
                    <div>
                        <h4 className="font-semibold text-[#171717] mb-1">Stay up to date</h4>
                        <p className="text-sm text-[#171717]/60">Get the latest recipes and tips delivered to your inbox.</p>
                    </div>
                    {subscribed ? (
                        <div className="px-5 py-3 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold">
                            ✓ Subscribed! Welcome to the ChefKit kitchen 🎉
                        </div>
                    ) : (
                        <form onSubmit={handleSubscribe} className="flex w-full sm:w-auto">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="flex-1 sm:w-64 px-4 py-3 rounded-l-full border border-r-0 border-[#171717]/20 bg-white focus:outline-none focus:border-[#fe4c5a] transition-colors"
                            />
                            <button type="submit" className="px-6 py-3 rounded-r-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-semibold hover:shadow-lg transition-shadow">
                                Subscribe
                            </button>
                        </form>
                    )}
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[#171717]/10">
                    <p className="text-sm text-[#171717]/50">
                        © 2026 ChefKit. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
