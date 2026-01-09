import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-[#fefdf9]">
            <Navbar />

            <section className="pt-32 pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fe4c5a]/10 text-[#fe4c5a] text-sm font-semibold mb-6">
                            <span>🔒</span>
                            <span>Privacy Policy</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold text-[#171717] mb-6">
                            Your Privacy <span className="gradient-text">Matters</span>
                        </h1>
                        <p className="text-[#171717]/60">Last updated: January 9, 2026</p>
                    </div>

                    {/* Content */}
                    <div className="prose prose-lg max-w-none">
                        <div className="glass rounded-3xl p-8 sm:p-12 space-y-8">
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
                                    Your information helps us personalize your cooking experience, provide recipe recommendations,
                                    and improve our AI algorithms. We never sell your personal data to third parties.
                                </p>
                                <ul className="mt-4 space-y-2 text-[#171717]/70">
                                    <li className="flex items-start gap-2">
                                        <span className="text-[#fe4c5a] mt-1">✓</span>
                                        Personalize recipe recommendations
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-[#fe4c5a] mt-1">✓</span>
                                        Improve our AI and app features
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-[#fe4c5a] mt-1">✓</span>
                                        Send important updates and notifications
                                    </li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-[#171717] mb-4">3. Data Security</h2>
                                <p className="text-[#171717]/70 leading-relaxed">
                                    We implement industry-standard security measures including encryption, secure servers,
                                    and regular security audits to protect your data.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-[#171717] mb-4">4. Your Rights</h2>
                                <p className="text-[#171717]/70 leading-relaxed">
                                    You have the right to access, correct, or delete your personal information at any time.
                                    You can manage your privacy settings within the app or contact us directly.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-[#171717] mb-4">5. Cookies</h2>
                                <p className="text-[#171717]/70 leading-relaxed">
                                    We use cookies to enhance your browsing experience and analyze site traffic.
                                    You can control cookie preferences through your browser settings.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-[#171717] mb-4">6. Contact Us</h2>
                                <p className="text-[#171717]/70 leading-relaxed">
                                    For any privacy-related questions, please contact us at{" "}
                                    <a href="mailto:privacy@chefkit.com" className="text-[#fe4c5a] hover:underline">
                                        privacy@chefkit.com
                                    </a>
                                </p>
                            </section>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
