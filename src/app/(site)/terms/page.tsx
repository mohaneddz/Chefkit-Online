import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of service" };

export default function TermsPage() {
  return (
    <div className="page narrow legal" lang="en" dir="ltr">
      <h1>Terms of <em>service</em></h1>
      <p className="note">Last updated: January 9, 2026</p>
      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using ChefKit, you agree to be bound by these Terms of Service.
          If you do not agree to these terms, please do not use our service.
        </p>
      </section>
      <section>
        <h2>2. Description of Service</h2>
        <p>
          ChefKit is an AI-powered cooking companion that provides recipe suggestions,
          ingredient scanning, and step-by-step cooking guides. Features may vary by subscription tier.
        </p>
      </section>
      <section>
        <h2>3. User Accounts</h2>
        <p>
          You are responsible for maintaining the confidentiality of your account credentials
          and for all activities that occur under your account. You must be at least 13 years old to use ChefKit.
        </p>
      </section>
      <section>
        <h2>4. User Content</h2>
        <p>
          You retain ownership of recipes and content you create. By sharing content publicly,
          you grant ChefKit a license to display and distribute that content within the platform.
        </p>
      </section>
      <section>
        <h2>5. Prohibited Uses</h2>
        <p>
          You agree not to:
        </p>
        <ul>
          <li>
            Use the service for any unlawful purpose
          </li>
          <li>
            Attempt to reverse engineer the application
          </li>
          <li>
            Share your account with others
          </li>
          <li>
            Upload malicious content or spam
          </li>
        </ul>
      </section>
      <section>
        <h2>6. Limitation of Liability</h2>
        <p>
          ChefKit is provided &quot;as is&quot; without warranties. We are not liable for any damages
          arising from your use of the service, including food-related outcomes from following recipes.
        </p>
      </section>
      <section>
        <h2>7. Changes to Terms</h2>
        <p>
          We may modify these terms at any time. Continued use of ChefKit after changes
          constitutes acceptance of the new terms.
        </p>
      </section>
      <section>
        <h2>8. Contact</h2>
        <p>
          For questions about these terms, contact us at{" "}
          <a href="mailto:legal@chefkit.com">
            legal@chefkit.com
          </a>
        </p>
      </section>
    </div>
  );
}
