import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";

// Serif — headings, display text
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Sans — body, UI labels
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAOMAO — Botanical Apothecary",
  description:
    "An interactive botanical apothecary and plant knowledge library. Identify specimens, explore traditional uses, and ask questions grounded in real botanical sources.",
  keywords: ["botanical", "herbarium", "plant identification", "apothecary", "herbal"],
  openGraph: {
    title: "MAOMAO — Botanical Apothecary",
    description: "Explore, identify, and understand plants — grounded in real botanical science.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
