import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "ChefKit - Your AI Kitchen Companion",
  description: "Transform your cooking experience with AI-powered recipe suggestions, smart ingredient scanning, and step-by-step guides. Join thousands of home chefs cooking smarter.",
  keywords: ["cooking app", "recipe app", "AI cooking", "kitchen companion", "meal planning"],
  authors: [{ name: "ChefKit Team" }],
  openGraph: {
    title: "ChefKit - Your AI Kitchen Companion",
    description: "Transform your cooking experience with AI-powered recipes",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
