import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartTravel — AI-Powered Travel Platform",
  description: "Discover and book 500+ curated travel packages with AI-powered recommendations. Best prices, instant booking, 24/7 support.",
  keywords: "travel, booking, AI travel, holiday packages, tours, India travel",
  openGraph: {
    title: "SmartTravel — AI-Powered Travel Platform",
    description: "Discover and book 500+ curated travel packages with AI-powered recommendations.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
