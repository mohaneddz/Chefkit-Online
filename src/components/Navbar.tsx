"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { href: "/#features", label: "Features" },
        { href: "/recipes", label: "Recipes" },
        { href: "/#pricing", label: "Pricing" },
        { href: "/support", label: "Support" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? "glass py-3 shadow-lg"
                : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="flex justify-center items-center pb-2">
                            <Image src="/icon.png" alt="Logo" width={40} height={40} />
                        </div>
                        <span className="text-xl font-bold text-[#171717] hidden sm:block">
                            Chef<span className="gradient-text">Kit</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative text-[#171717] font-medium hover:text-[#fe4c5a] transition-colors duration-300 group"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] group-hover:w-full transition-all duration-300" />
                            </Link>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="hidden md:flex items-center gap-3">
                        <Link href="/app" className="px-5 py-2.5 rounded-full border-2 border-[#fe4c5a]/30 text-[#fe4c5a] font-semibold hover:bg-[#fe4c5a]/10 transition-all duration-300">
                            Try Live ✨
                        </Link>
                        <Link href="/waitlist" className="relative px-6 py-2.5 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-semibold overflow-hidden group hover:animate-pulse-glow transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(254,76,90,0.5)]">
                            <span className="relative z-10">Download App</span>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 group"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span
                            className={`w-6 h-0.5 bg-[#171717] rounded-full transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""
                                }`}
                        />
                        <span
                            className={`w-6 h-0.5 bg-[#171717] rounded-full transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""
                                }`}
                        />
                        <span
                            className={`w-6 h-0.5 bg-[#171717] rounded-full transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                                }`}
                        />
                    </button>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`md:hidden overflow-hidden transition-all duration-500 ${mobileMenuOpen ? "max-h-80 mt-4" : "max-h-0"
                        }`}
                >
                    <div className="glass rounded-2xl p-6 space-y-4">
                        {navLinks.map((link, index) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block text-[#171717] font-medium hover:text-[#fe4c5a] transition-colors duration-300 py-2"
                                style={{ animationDelay: `${index * 100}ms` }}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link href="/app" onClick={() => setMobileMenuOpen(false)} className="w-full mt-2 px-6 py-3 rounded-full border-2 border-[#fe4c5a] text-[#fe4c5a] font-semibold text-center block">
                            Try Live ✨
                        </Link>
                        <Link href="/waitlist" className="w-full mt-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-semibold shadow-lg text-center block">
                            Download App
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
