"use client";

import { useState } from "react";
import { AuthSession, loginChefKit, signupChefKit } from "@/lib/chefkit-api";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (session: AuthSession) => void;
}

export default function AuthModal({
  open,
  onClose,
  onSuccess,
}: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);

    try {
      if (mode === "login") {
        const session = await loginChefKit(email.trim(), password);
        onSuccess(session);
        onClose();
      } else {
        if (fullName.trim().length < 3) {
          throw new Error("Full name must be at least 3 characters.");
        }
        if (password.length < 8) {
          throw new Error("Password must be at least 8 characters.");
        }
        const res = await signupChefKit(fullName.trim(), email.trim(), password);
        setInfo(res.message);
        setMode("login");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#171717]/10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#171717]/5 hover:bg-[#171717]/10 flex items-center justify-center text-[#171717]/70 transition"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fe4c5a]/10 text-[#fe4c5a] text-xs font-semibold mb-3">
            📱 Synced with ChefKit Mobile
          </span>
          <h2 className="text-2xl font-bold text-[#171717]">
            {mode === "login" ? "Sign in to ChefKit" : "Create ChefKit Account"}
          </h2>
          <p className="text-sm text-[#171717]/60 mt-1">
            {mode === "login"
              ? "Use the exact same email & password as your mobile app."
              : "Your account works on both ChefKit Web and Mobile."}
          </p>
        </div>

        <div className="flex rounded-2xl bg-[#171717]/5 p-1 mb-5">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold transition ${
              mode === "login"
                ? "bg-white text-[#171717] shadow-sm"
                : "text-[#171717]/60 hover:text-[#171717]"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setError(null);
            }}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold transition ${
              mode === "signup"
                ? "bg-white text-[#171717] shadow-sm"
                : "text-[#171717]/60 hover:text-[#171717]"
            }`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {info && (
          <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
            {info}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-semibold text-[#171717]/70 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Chef Gordon"
                className="w-full rounded-xl border border-[#171717]/15 px-4 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#fe4c5a]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#171717]/70 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#171717]/15 px-4 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#fe4c5a]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#171717]/70 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-[#171717]/15 px-4 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#fe4c5a]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] text-white font-semibold text-sm shadow-lg hover:opacity-95 transition disabled:opacity-60"
          >
            {loading
              ? "Connecting to ChefKit..."
              : mode === "login"
                ? "Sign In"
                : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}
