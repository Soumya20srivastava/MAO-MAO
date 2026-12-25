import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: { default: "Maomao Herbarium", template: "%s · Maomao Herbarium" },
  description: "A source-first botanical field guide for curious minds.",
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}
