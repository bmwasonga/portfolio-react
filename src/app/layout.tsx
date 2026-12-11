import type {Metadata, Viewport} from "next";
import type {ReactNode} from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ben Wasonga — Senior Frontend Engineer",
  description:
    "Ben Wasonga is a Nairobi-based Senior Frontend Engineer at SilverBirch Studios, ReactDevsKe co-leader, and former Storyblok Technical Support Engineer.",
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
  },
};

export const viewport: Viewport = {
  themeColor: [
    {media: "(prefers-color-scheme: light)", color: "#f5f6f3"},
    {media: "(prefers-color-scheme: dark)", color: "#070e11"},
  ],
};

const themeInitScript = `
(() => {
  try {
    const stored = localStorage.getItem('isDark');
    const dark = stored === null
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : JSON.parse(stored);
    document.documentElement.classList.toggle('theme-dark', dark);
    document.documentElement.classList.toggle('theme-light', !dark);
  } catch (_) {}
})();
`;

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: themeInitScript}} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
