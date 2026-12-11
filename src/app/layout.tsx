import type {Metadata, Viewport} from "next";
import type {ReactNode} from "react";
import {Outfit, Syne} from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wasonga.me"),
  title: {
    default: "Ben Wasonga — Senior Frontend Engineer",
    template: "%s · Ben Wasonga",
  },
  description:
    "Senior Frontend Engineer with 5 years experience in React and Next.js — product teams, Storyblok enterprise CMS, and ReactDevsKe community leadership.",
  authors: [{name: "Ben Wasonga", url: "https://wasonga.me"}],
  creator: "Ben Wasonga",
  icons: {
    icon: [
      {url: "/favicon-32x32.png", sizes: "32x32", type: "image/png"},
      {url: "/favicon-16x16.png", sizes: "16x16", type: "image/png"},
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "Ben Wasonga — Senior Frontend Engineer",
    description:
      "React / Next.js engineer, ReactDevsKe co-leader, and community builder based in Nairobi.",
    type: "website",
    url: "https://wasonga.me/",
    siteName: "Ben Wasonga",
    locale: "en_KE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ben Wasonga — Senior Frontend Engineer",
    description:
      "React / Next.js engineer and ReactDevsKe co-leader based in Nairobi.",
    creator: "@ItsWasonga",
  },
  alternates: {canonical: "https://wasonga.me/"},
};

export const viewport: Viewport = {
  themeColor: "#f4f6f3",
};

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en" className={`${outfit.variable} ${syne.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
