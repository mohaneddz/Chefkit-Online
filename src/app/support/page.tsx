"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const faqs = [
    {
        question: "How do I get started with ChefKit?",
        answer: "Simply download the app, create an account, and start exploring recipes! Our AI will learn your preferences as you cook.",
    },
    {
        question: "Is ChefKit free to use?",
        answer: "ChefKit is free to use with ads. You can subscribe to ChefKit Pro to remove ads and unlock premium features.",
    },
    {
        question: "Can I save my favorite recipes?",
        answer: "Yes! You can save unlimited recipes to your personal cookbook and organize them into custom collections.",
    },
    {
        question: "How do I promote my recipes as a chef?",
        answer: "Chefs can subscribe to our 'Chef Pro' plan to get promoted, receive a verified badge, and increase visibility for their recipes.",
    },
];

export default function SupportPage() {
    const [mainTab, setMainTab] = useState<"support" | "legal">("support");
    const [legalTab, setLegalTab] = useState<"privacy" | "terms">("privacy");
    
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <main className="min-h-screen bg-[#fefdf9]">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fe4c5a]/10 text-[#fe4c5a] text-sm font-semibold mb-6">
                        <span>🤝</span>
                        <span>Help & Legal</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-[#171717] mb-6">
                        How can we <span className="gradient-text">help you?</span>
                    </h1>
                    
                    {/* Main Tab Switcher */}
                    <div className="flex bg-white p-1.5 rounded-2xl border border-[#171717]/5 max-w-sm mx-auto shadow-sm">
                        <button
                            onClick={() => setMainTab("support")}
                            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                                mainTab === "support"
                                    ? "bg-[#171717] text-white shadow-md"
                                    : "text-[#171717]/60 hover:text-[#171717]"
                            }`}
                        >
                            Get Support
                        </button>
                        <button
                            onClick={() => setMainTab("legal")}
                            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                                mainTab === "legal"
                                    ? "bg-[#171717] text-white shadow-md"
                                    : "text-[#171717]/60 hover:text-[#171717]"
                            }`}
                        >
                            Legal Center
                        </button>
                    </div>
                </div>
            </section>

            <section className="pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {mainTab === "support" ? (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {/* FAQ Side */}
                            <div>
                                <h2 className="text-2xl font-bold text-[#171717] mb-8 flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-[#fe4c5a]/10 flex items-center justify-center text-sm">❓</span>
                                    FAQ
                                </h2>
                                <div className="space-y-4">
                                    {faqs.map((faq, index) => (
                                        <details
                                            key={index}
                                            className="group glass rounded-2xl overflow-hidden"
                                        >
                                            <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                                                <span className="font-semibold text-[#171717] pr-4">{faq.question}</span>
                                                <svg className="w-5 h-5 text-[#fe4c5a] transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </summary>
                                            <div className="px-6 pb-6 text-[#171717]/70">
                                                {faq.answer}
                                            </div>
                                        </details>
                                    ))}
                                </div>

                                <div className="mt-12 p-8 glass rounded-3xl space-y-6">
                                    <h3 className="font-bold text-[#171717]">Other ways to connect</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] flex items-center justify-center text-white text-sm">
                                                📧
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-[#171717]">Email Us</p>
                                                <p className="text-sm text-[#171717]/60">support@chefkit.com</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form Side */}
                            <div className="glass rounded-3xl p-8 sm:p-10">
                                <h2 className="text-2xl font-bold text-[#171717] mb-8 flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-[#ff914c]/10 flex items-center justify-center text-sm">✉️</span>
                                    Send a Message
                                </h2>
                                {!submitted ? (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-[#171717] mb-2">Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full px-4 py-3 rounded-xl border border-[#171717]/10 bg-white/50 focus:outline-none focus:border-[#fe4c5a] transition-all"
                                                    placeholder="John Doe"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-[#171717] mb-2">Email</label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    className="w-full px-4 py-3 rounded-xl border border-[#171717]/10 bg-white/50 focus:outline-none focus:border-[#fe4c5a] transition-all"
                                                    placeholder="john@example.com"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-[#171717] mb-2">Subject</label>
                                            <select
                                                value={formData.subject}
                                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl border border-[#171717]/10 bg-white/50 focus:outline-none focus:border-[#fe4c5a] transition-all"
                                            >
                                                <option value="">Select a topic</option>
                                                <option value="general">General Inquiry</option>
                                                <option value="support">Technical Support</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-[#171717] mb-2">Message</label>
                                            <textarea
                                                required
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                rows={5}
                                                className="w-full px-4 py-3 rounded-xl border border-[#171717]/10 bg-white/50 focus:outline-none focus:border-[#fe4c5a] transition-all resize-none"
                                                placeholder="How can we help?"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full py-4 rounded-xl bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-semibold hover:shadow-lg transition-all"
                                        >
                                            Send Message
                                        </button>
                                    </form>
                                ) : (
                                    <div className="text-center py-12">
                                        <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#fe4c5a] to-[#ff914c] flex items-center justify-center text-3xl mb-6 text-white">
                                            ✓
                                        </div>
                                        <h3 className="text-2xl font-bold text-[#171717] mb-2">Message Sent!</h3>
                                        <p className="text-[#171717]/60">We&apos;ll get back to you as soon as possible.</p>
                                        <button 
                                            onClick={() => setSubmitted(false)}
                                            className="mt-8 text-[#fe4c5a] font-medium hover:underline"
                                        >
                                            Send another message
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                             {/* Legal Tab Switcher */}
                             <div className="flex border-b border-[#171717]/10 mb-8">
                                <button
                                    onClick={() => setLegalTab("privacy")}
                                    className={`px-6 py-3 font-semibold border-b-2 transition-all ${
                                        legalTab === "privacy"
                                            ? "border-[#fe4c5a] text-[#fe4c5a]"
                                            : "border-transparent text-[#171717]/60 hover:text-[#171717]"
                                    }`}
                                >
                                    Privacy Policy
                                </button>
                                <button
                                    onClick={() => setLegalTab("terms")}
                                    className={`px-6 py-3 font-semibold border-b-2 transition-all ${
                                        legalTab === "terms"
                                            ? "border-[#fe4c5a] text-[#fe4c5a]"
                                            : "border-transparent text-[#171717]/60 hover:text-[#171717]"
                                    }`}
                                >
                                    Terms of Service
                                </button>
                            </div>

                            <div className="glass rounded-3xl p-8 sm:p-12">
                                {legalTab === "privacy" ? (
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
                                            <h2 className="text-2xl font-bold text-[#171717] mb-4">3. Subscription Terms</h2>
                                            <p className="text-[#171717]/70 leading-relaxed">
                                                Payments for Pro and Chef Pro subscriptions are handled through the respective App Store or Play Store.
                                            </p>
                                        </section>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </main>
    );
}
