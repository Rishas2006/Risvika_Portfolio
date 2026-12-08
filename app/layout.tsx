import type { Metadata, Viewport } from "next";
// @ts-ignore Next.js provides CSS module declarations and handles this side-effect import during builds.
import "./globals.css";
import { portfolio } from "@/data/portfolio";
import Constellation from "@/components/Constellation";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: `${portfolio.name} | HND in CS Graduate & Developer`,
  description: portfolio.tagline,
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050a18",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body id="top">
        <Constellation />
        <SiteNav />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
