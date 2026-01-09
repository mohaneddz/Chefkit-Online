import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const faqs = [
    {
        question: "How do I get started with ChefKit?",
        answer: "Simply download the app, create an account, and start exploring recipes! Our AI will learn your preferences as you cook.",
    },
    {
        question: "Is ChefKit free to use?",
        answer: "ChefKit offers a free tier with access to basic features. Premium features are available with our subscription plans.",
    },
    {
        question: "How often is the recipe database updated?",
        answer: "Our recipe database is updated daily with fresh recipes from around the world, curated by our team and community.",
    },
    {
        question: "Can I save my favorite recipes?",
        answer: "Yes! You can save unlimited recipes to your personal cookbook and organize them into custom collections.",
    },
    {
        question: "Does ChefKit work offline?",
        answer: "You can download recipes for offline access. The AI features require an internet connection.",
    },
    {
        question: "How do I contact support?",
        answer: "You can reach our support team via the Contact page or email us at support@chefkit.com.",
    },
];

export default function HelpCenterPage() {
    return (
        <main className="min-h-screen bg-[#fefdf9]">
            <Navbar />

            <section className="pt-32 pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fe4c5a]/10 text-[#fe4c5a] text-sm font-semibold mb-6">
                            <span>❓</span>
                            <span>Help Center</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold text-[#171717] mb-6">
                            How can we <span className="gradient-text">help you?</span>
                        </h1>
                        <p className="text-lg text-[#171717]/60 max-w-2xl mx-auto">
                            Find answers to common questions or reach out to our support team.
                        </p>
                    </div>

                    {/* Search */}
                    <div className="max-w-xl mx-auto mb-16">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search for help..."
                                className="w-full px-6 py-4 pl-14 rounded-full border border-[#171717]/20 bg-white focus:outline-none focus:border-[#fe4c5a] focus:ring-2 focus:ring-[#fe4c5a]/20 transition-all"
                            />
                            <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#171717]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>

                    {/* FAQs */}
                    <div className="space-y-4 mb-16">
                        <h2 className="text-2xl font-bold text-[#171717] mb-8">Frequently Asked Questions</h2>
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

                    {/* Contact CTA */}
                    <div className="text-center p-8 glass rounded-3xl">
                        <h3 className="text-xl font-bold text-[#171717] mb-2">Still need help?</h3>
                        <p className="text-[#171717]/60 mb-6">Our support team is always here to assist you.</p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-semibold hover:shadow-lg transition-all"
                        >
                            Contact Support
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
