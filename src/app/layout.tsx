import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Entro | Enterprise SEO & AEO Growth",
    template: "%s | Entro",
  },
  description: "Data-driven, enterprise-grade organic growth for VC-backed companies. SEO and AEO strategies that scale.",
  keywords: ["SEO", "AEO", "organic growth", "B2B SaaS", "FinTech", "enterprise SEO"],
  authors: [{ name: "Entro" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://entro.com",
    siteName: "Entro",
    title: "Entro | Enterprise SEO & AEO Growth",
    description: "Data-driven, enterprise-grade organic growth for VC-backed companies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Entro | Enterprise SEO & AEO Growth",
    description: "Data-driven, enterprise-grade organic growth for VC-backed companies.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
