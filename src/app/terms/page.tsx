import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#fefdf9]">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff914c]/10 text-[#ff914c] text-sm font-semibold mb-6">
              <span>📄</span>
              <span>Terms of Service</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#171717] mb-6">
              Terms of <span className="gradient-text">Service</span>
            </h1>
            <p className="text-[#171717]/60">Last updated: January 9, 2026</p>
          </div>

          {/* Content */}
          <div className="glass rounded-3xl p-8 sm:p-12 space-y-8">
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
                ChefKit is an AI-powered cooking companion that provides recipe suggestions, 
                ingredient scanning, and step-by-step cooking guides. Features may vary by subscription tier.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#171717] mb-4">3. User Accounts</h2>
              <p className="text-[#171717]/70 leading-relaxed">
                You are responsible for maintaining the confidentiality of your account credentials 
                and for all activities that occur under your account. You must be at least 13 years old to use ChefKit.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#171717] mb-4">4. User Content</h2>
              <p className="text-[#171717]/70 leading-relaxed">
                You retain ownership of recipes and content you create. By sharing content publicly, 
                you grant ChefKit a license to display and distribute that content within the platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#171717] mb-4">5. Prohibited Uses</h2>
              <p className="text-[#171717]/70 leading-relaxed mb-4">
                You agree not to:
              </p>
              <ul className="space-y-2 text-[#171717]/70">
                <li className="flex items-start gap-2">
                  <span className="text-[#fe4c5a] mt-1">✕</span>
                  Use the service for any unlawful purpose
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#fe4c5a] mt-1">✕</span>
                  Attempt to reverse engineer the application
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#fe4c5a] mt-1">✕</span>
                  Share your account with others
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#fe4c5a] mt-1">✕</span>
                  Upload malicious content or spam
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#171717] mb-4">6. Limitation of Liability</h2>
              <p className="text-[#171717]/70 leading-relaxed">
                ChefKit is provided &quot;as is&quot; without warranties. We are not liable for any damages 
                arising from your use of the service, including food-related outcomes from following recipes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#171717] mb-4">7. Changes to Terms</h2>
              <p className="text-[#171717]/70 leading-relaxed">
                We may modify these terms at any time. Continued use of ChefKit after changes 
                constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#171717] mb-4">8. Contact</h2>
              <p className="text-[#171717]/70 leading-relaxed">
                For questions about these terms, contact us at{" "}
                <a href="mailto:legal@chefkit.com" className="text-[#fe4c5a] hover:underline">
                  legal@chefkit.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
