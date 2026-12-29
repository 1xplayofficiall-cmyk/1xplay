import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import SmoothScroll from "./components/SmoothScroll";
import GlobalJsonLd from "./components/GlobalJsonLd";
import GoogleAnalytics from "./components/GoogleAnalytics";
import ContentProtection from "./components/ContentProtection";
import { rootMetadata } from "./seo";

// Self-hosted (variable) fonts — no build-time fetch to Google.
// Roboto Slab is exposed as --font-bebas: that's the variable globals.css @theme
// and every page (font-[var(--font-bebas)]) actually consume.
const robotoSlab = localFont({
  src: "./fonts/RobotoSlab.woff2",
  weight: "400 700",
  variable: "--font-bebas",
  display: "swap",
});
const dmSans = localFont({
  src: "./fonts/DMSans.woff2",
  weight: "300 500",
  variable: "--font-dm",
  display: "swap",
});
const syne = localFont({
  src: "./fonts/Syne.woff2",
  weight: "400 800",
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#080A0E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${robotoSlab.variable} ${dmSans.variable} ${syne.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-screen flex flex-col">
        {/* <ContentProtection /> */}
        <GoogleAnalytics />
        <GlobalJsonLd />
        <SmoothScroll />
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
