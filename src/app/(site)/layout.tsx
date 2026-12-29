import type { Metadata, Viewport } from "next";
import { Outfit, Tajawal } from "next/font/google";
import { Shell } from "@/components/Shell";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], adjustFontFallback: false });
/** Outfit has no Arabic letters, so Arabic uses a rounded font of the same character. */
const tajawal = Tajawal({ variable: "--font-tajawal", subsets: ["arabic"], weight: ["400", "500", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://chefkit-online.vercel.app"),
  title: { default: "ChefKit: cook with what you have", template: "%s | ChefKit" },
  description: "Tell ChefKit what is in your kitchen, see what you can cook, and follow each step without touching the screen.",
  openGraph: { siteName: "ChefKit", type: "website", images: "/dishes/couscous.avif" },
};
export const viewport: Viewport = { themeColor: "#fefdf9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${tajawal.variable}`} suppressHydrationWarning>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
