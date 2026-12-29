import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./webApp.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Your account | ChefKit",
  description: "Sign in with your ChefKit account to keep your pantry and favourite recipes with you.",
};
export const viewport: Viewport = { themeColor: "#fefdf9" };

export default function WebAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} antialiased`}>{children}</body>
    </html>
  );
}
