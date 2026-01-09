"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export default function WaitlistPage() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubmitted(true);
        }
    };

    return (
        <main className="min-h-screen bg-[#fefdf9] text-gray-900 selection:bg-[#fe4c5a] selection:text-white">
            <Navbar />
            
            <section className="relative flex items-center justify-center min-h-screen py-20 overflow-hidden">
                {/* Light background visuals */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#fefdf9] to-[#fefdf9] z-10" />
                    <Image 
                        src="/hero-bg.jpg" // Using hero-bg as placeholder for a rich kitchen texture or abstract
                        alt="Background" 
                        fill 
                        className="object-cover opacity-5"
                    />
                </div>

                {/* Golden/Premium accents */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#fe4c5a] rounded-full mix-blend-multiply filter blur-[100px] opacity-10 animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ff914c] rounded-full mix-blend-multiply filter blur-[100px] opacity-10 animate-pulse delay-1000" />

                <div className="relative z-20 w-full max-w-4xl px-4 mx-auto">
                    <div className="flex flex-col items-center gap-12 md:flex-row lg:gap-20">
                        {/* The "Ticket" Visual - Left Side */}
                        <div className="w-full md:w-1/2 perspective-1000">
                            <div className="relative transition-transform duration-500 transform group hover:rotate-y-6 hover:rotate-x-6 preserve-3d">
                                {/* Ticket Card */}
                                <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-[2rem] border border-gray-200 p-8 shadow-2xl overflow-hidden aspect-[3/4] flex flex-col justify-between">
                                    {/* Shine effect */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-gray-200/30 to-transparent skew-x-12 translate-x-[-150%] group-hover:animate-shine" />
                                    
                                    <div className="flex items-start justify-between">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#fe4c5a] to-[#ff914c] flex items-center justify-center text-xl shadow-lg shadow-[#fe4c5a]/20">
                                            👨‍🍳
                                        </div>
                                        <div className="text-right">
                                            <p className="font-mono text-xs tracking-widest text-gray-400 uppercase">Access Pass</p>
                                            <p className="font-mono text-gray-700">#0000 8492</p>
                                        </div>
                                    </div>

                                    <div className="my-8 space-y-6">
                                        <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600">
                                            ChefKit<br />Premium
                                        </h3>
                                        <div className="space-y-3">
                                            <div className="w-2/3 h-2 bg-gray-200 rounded-full" />
                                            <div className="w-1/2 h-2 bg-gray-200 rounded-full" />
                                        </div>
                                    </div>

                                    <div className="pt-8 border-t border-gray-200">
                                        <div className="flex items-center gap-3">
                                            <div className="flex -space-x-2">
                                                 <div className="w-8 h-8 bg-gray-200 border border-white rounded-full" />
                                                 <div className="w-8 h-8 bg-gray-200 border border-white rounded-full" />
                                            </div>
                                            <span className="text-xs text-gray-400">VIP Waitlist</span>
                                        </div>
                                    </div>
                                    
                                    {/* Barcode decorative */}
                                    <div className="absolute w-16 h-16 bottom-8 right-8 opacity-20">
                                        <div className="w-full h-full border-2 border-gray-900 flex items-center justify-center text-[10px] font-mono">QR</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content - Right Side */}
                        <div className="w-full space-y-8 text-center md:w-1/2 md:text-left">
                            <div>
                                <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                                    Your Table is <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fe4c5a] to-[#ff914c]">Almost Ready</span>
                                </h1>
                                <p className="text-lg leading-relaxed text-gray-600">
                                    Experience the future of culinary intelligence. Reserve your spot for exclusive early access and chef-tier benefits.
                                </p>
                            </div>

                            {!submitted ? (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="relative">
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email address"
                                            required
                                            className="w-full px-6 py-4 rounded-xl bg-white border border-gray-200 focus:border-[#fe4c5a] focus:bg-gray-50 focus:outline-none transition-all placeholder:text-gray-400 text-gray-900"
                                        />
                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 rounded bg-gray-100 text-[10px] font-mono text-gray-500 uppercase border border-gray-200">
                                            Enter
                                        </div>
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full py-4 rounded-xl bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-bold tracking-wide shadow-lg shadow-[#fe4c5a]/25 hover:shadow-[#fe4c5a]/40 hover:scale-[1.02] transition-all duration-300"
                                    >
                                        Claim Your Spot
                                    </button>
                                    <p className="text-xs text-center text-gray-400">
                                        Limited spots available for the beta release.
                                    </p>
                                </form>
                            ) : (
                                <div className="p-6 bg-white border border-gray-200 rounded-2xl animate-in fade-in slide-in-from-bottom-4">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="flex items-center justify-center w-10 h-10 text-green-500 rounded-full bg-green-500/20">
                                            ✓
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">Reservation Confirmed</h3>
                                            <p className="text-sm text-gray-600">We&apos;ve sent a confirmation to {email}</p>
                                        </div>
                                    </div>
                                    <Link 
                                        href="/"
                                        className="text-sm text-gray-500 transition-colors hover:text-gray-900"
                                    >
                                        ← Return to Home
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
