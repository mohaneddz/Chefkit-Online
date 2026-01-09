"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";

export default function LegalPage() {
    const [activeTab, setActiveTab] = useState<"privacy" | "terms">("privacy");

    return (
        <main className="min-h-screen bg-[#fefdf9]">
            <Navbar />

            <section className="pt-32 pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717]/5 text-[#171717]/60 text-sm font-semibold mb-6">
                            <span>⚖️</span>
                            <span>Legal Center</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold text-[#171717] mb-6">
                            Privacy & <span className="gradient-text">Terms</span>
                        </h1>
                        <p className="text-[#171717]/60">Last updated: January 9, 2026</p>
                    </div>

                    {/* Tab Switcher */}
                    <div className="flex bg-white/50 p-1 rounded-2xl border border-[#171717]/5 max-w-sm mx-auto mb-12">
                        <button
                            onClick={() => setActiveTab("privacy")}
                            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                                activeTab === "privacy"
                                    ? "bg-white text-[#fe4c5a] shadow-sm"
                                    : "text-[#171717]/40 hover:text-[#171717]/60"
                            }`}
                        >
                            Privacy Policy
                        </button>
                        <button
                            onClick={() => setActiveTab("terms")}
                            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                                activeTab === "terms"
                                    ? "bg-white text-[#fe4c5a] shadow-sm"
                                    : "text-[#171717]/40 hover:text-[#171717]/60"
                            }`}
                        >
                            Terms of Service
                        </button>
                    </div>

                    {/* Content */}
                    <div className="glass rounded-3xl p-8 sm:p-12">
                        {activeTab === "privacy" ? (
                            <div className="space-y-8 animate-in fade-in duration-500">
                                <section>
                                    <h2 className="text-2xl font-bold text-[#171717] mb-4">1. Information We Collect</h2>
                                    <p className="text-[#171717]/70 leading-relaxed">
                                        We collect information you provide directly, including your name, email address, and cooking preferences.
                                        When you use our ingredient scanner, we process images locally on your device and do not store them on our servers.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="text-2xl font-bold text-[#171717] mb-4">2. How We Use Your Information</h2>
                                    <p className="text-[#171717]/70 leading-relaxed">
                                        Your information helps us personalize your cooking experience and improve our AI algorithms.
                                        We never sell your personal data to third parties.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="text-2xl font-bold text-[#171717] mb-4">3. Data Security</h2>
                                    <p className="text-[#171717]/70 leading-relaxed">
                                        We implement industry-standard security measures including encryption and secure servers to protect your data.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="text-2xl font-bold text-[#171717] mb-4">4. Contact Us</h2>
                                    <p className="text-[#171717]/70 leading-relaxed">
                                        For privacy questions, contact us at{" "}
                                        <a href="mailto:privacy@chefkit.com" className="text-[#fe4c5a] hover:underline">
                                            privacy@chefkit.com
                                        </a>
                                    </p>
                                </section>
                            </div>
                        ) : (
                            <div className="space-y-8 animate-in fade-in duration-500">
                                <section>
                                    <h2 className="text-2xl font-bold text-[#171717] mb-4">1. Acceptance of Terms</h2>
                                    <p className="text-[#171717]/70 leading-relaxed">
                                        By accessing or using ChefKit, you agree to be bound by these Terms of Service.
                                        If you do not agree to these terms, please do not use our service.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="text-2xl font-bold text-[#171717] mb-4">2. Description of Service</h2>
                                    <p className="text-[#171717]/70 leading-relaxed">
                                        ChefKit is an AI-powered cooking companion. Features vary by subscription tier (Free, Pro, Chef Pro).
                                    </p>
                                </section>

                                <section>
                                    <h2 className="text-2xl font-bold text-[#171717] mb-4">3. Prohibited Uses</h2>
                                    <p className="text-[#171717]/70 leading-relaxed mb-4">
                                        You agree not to use the service for any unlawful purpose or attempt to reverse engineer the application.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="text-2xl font-bold text-[#171717] mb-4">4. Subscription Terms</h2>
                                    <p className="text-[#171717]/70 leading-relaxed">
                                        Payments for Pro and Chef Pro subscriptions are handled through the respective App Store or Play Store.
                                    </p>
                                </section>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
