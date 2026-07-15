import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const sans = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const existingBrandImage =
  "https://images.squarespace-cdn.com/content/v1/664fda580b885632d33487c9/196486b1-2ec7-447d-878a-c5d2327e0239/zinverness_scifi.jpg?format=1500w";

export const metadata: Metadata = {
  title: "Web & Wolf — Strategic Branding & Design",
  description: "A full-service branding and design agency for ambitious consumer goods.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Web & Wolf — Strategic Branding & Design",
    description: "A full-service branding and design agency for ambitious consumer goods.",
    type: "website",
    images: [{ url: existingBrandImage, alt: "Web & Wolf wine campaign artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web & Wolf — Strategic Branding & Design",
    description: "A full-service branding and design agency for ambitious consumer goods.",
    images: [existingBrandImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
