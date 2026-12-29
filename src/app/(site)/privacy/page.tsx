import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <div className="page narrow legal" lang="en" dir="ltr">
      <h1>Privacy <em>policy</em></h1>
      <p className="note">Last updated: December 29, 2026</p>
      <section>
        <h2>1. Information We Collect</h2>
        <p>
          We collect information you provide directly, including your name, email address, and cooking preferences.
          When you use our ingredient scanner, we process images locally on your device and do not store them on our servers.
        </p>
      </section>
      <section>
        <h2>2. How We Use Your Information</h2>
        <p>
          Your information helps us personalize your cooking experience, provide recipe recommendations,
          and improve our AI algorithms. We never sell your personal data to third parties.
        </p>
        <ul>
          <li>
            Personalize recipe recommendations
          </li>
          <li>
            Improve our AI and app features
          </li>
          <li>
            Send important updates and notifications
          </li>
        </ul>
      </section>
      <section>
        <h2>3. Data Security</h2>
        <p>
          We implement industry-standard security measures including encryption, secure servers,
          and regular security audits to protect your data.
        </p>
      </section>
      <section>
        <h2>4. Your Rights</h2>
        <p>
          You have the right to access, correct, or delete your personal information at any time.
          You can manage your privacy settings within the app or contact us directly.
        </p>
      </section>
      <section>
        <h2>5. Cookies</h2>
        <p>
          We use cookies to enhance your browsing experience and analyze site traffic.
          You can control cookie preferences through your browser settings.
        </p>
      </section>
      <section>
        <h2>6. Contact Us</h2>
        <p>
          For any privacy-related questions, please contact us at{" "}
          <a href="mailto:privacy@chefkit.com">
            privacy@chefkit.com
          </a>
        </p>
      </section>
      <section>
        <h2>7. This website</h2>
        <p>Your kitchen, saved dishes, shopping list and settings stay in your browser. No account is needed.</p>
        <p>If you ask the cooking companion something our recipes cannot answer, your question, your last three questions, the recipe, the step and the foods you avoid are sent to Groq, an online AI service.</p>
        <p>Voice control uses your browser&apos;s speech recognition, which may use an online service. Wave control reads the camera picture on your device and does not record it.</p>
        <p>If you sign in on the <Link href="/app">account page</Link>, your email, password and favourite recipes are handled by the ChefKit server.</p>
      </section>
    </div>
  );
}
