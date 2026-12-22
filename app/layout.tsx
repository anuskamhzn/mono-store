import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";

import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StoreHydration } from "@/components/layout/store-hydration";
import { CartDrawer } from "@/components/layout/cart-drawer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MONO. — Minimalist Store",
    template: "%s | MONO.",
  },
  description: "Minimalist, slightly vintage-inspired online store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-white text-neutral-950 font-sans antialiased">
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-white focus:p-3">
          Skip to content
        </a>
        <AnnouncementBar />
        <Navbar />
        <StoreHydration />
        <main id="content" className="flex-1">{children}</main>
        <Suspense fallback={<div className="h-24 border-t border-neutral-200" />}>
          <Footer />
        </Suspense>
        <CartDrawer />
      </body>
    </html>
  );
}