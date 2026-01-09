"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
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
      
      <section className="pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff914c]/10 text-[#ff914c] text-sm font-semibold mb-6">
              <span>💬</span>
              <span>Contact Us</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#171717] mb-6">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-lg text-[#171717]/60 max-w-2xl mx-auto">
              Have a question, feedback, or just want to say hello? We&apos;d love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="glass rounded-3xl p-8">
                <h3 className="text-xl font-bold text-[#171717] mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#fe4c5a] to-[#ff914c] flex items-center justify-center text-white text-xl">
                      📧
                    </div>
                    <div>
                      <p className="font-semibold text-[#171717]">Email</p>
                      <p className="text-[#171717]/60">support@chefkit.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#fe4c5a] to-[#ff914c] flex items-center justify-center text-white text-xl">
                      📍
                    </div>
                    <div>
                      <p className="font-semibold text-[#171717]">Office</p>
                      <p className="text-[#171717]/60">123 Culinary Street<br />San Francisco, CA 94102</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#fe4c5a] to-[#ff914c] flex items-center justify-center text-white text-xl">
                      ⏰
                    </div>
                    <div>
                      <p className="font-semibold text-[#171717]">Hours</p>
                      <p className="text-[#171717]/60">Mon-Fri: 9AM - 6PM PST</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response time */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#fe4c5a]/10 to-[#ff914c]/10">
                <p className="text-sm text-[#171717]/70">
                  <span className="font-semibold text-[#171717]">⚡ Quick Response</span><br />
                  We typically respond within 24 hours during business days.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass rounded-3xl p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-[#171717] mb-2">Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#171717]/20 bg-white focus:outline-none focus:border-[#fe4c5a] focus:ring-2 focus:ring-[#fe4c5a]/20 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#171717] mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#171717]/20 bg-white focus:outline-none focus:border-[#fe4c5a] focus:ring-2 focus:ring-[#fe4c5a]/20 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#171717] mb-2">Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#171717]/20 bg-white focus:outline-none focus:border-[#fe4c5a] focus:ring-2 focus:ring-[#fe4c5a]/20 transition-all"
                    >
                      <option value="">Select a topic</option>
                      <option value="general">General Inquiry</option>
                      <option value="support">Technical Support</option>
                      <option value="feedback">Feedback</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#171717] mb-2">Message</label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-[#171717]/20 bg-white focus:outline-none focus:border-[#fe4c5a] focus:ring-2 focus:ring-[#fe4c5a]/20 transition-all resize-none"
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
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#fe4c5a] to-[#ff914c] flex items-center justify-center text-3xl mb-6">
                    ✓
                  </div>
                  <h3 className="text-2xl font-bold text-[#171717] mb-2">Message Sent!</h3>
                  <p className="text-[#171717]/60">We&apos;ll get back to you as soon as possible.</p>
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
