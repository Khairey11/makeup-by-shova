import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bridal Makeup Artist in Itahari | Make Up by Shova",
  description:
    "Itahari\u2019s dedicated bridal makeup artist. Flawless, sweat-proof HD makeup that lasts from your first vow to the final photograph. Exclusively serving brides within Itahari.",
  keywords: [
    "bridal makeup Itahari",
    "wedding makeup artist Itahari",
    "Make Up by Shova",
    "Nepali bridal makeup",
    "Itahari beautician",
    "bridal makeup artist Nepal",
    "HD airbrush makeup",
    "wedding makeup Itahari",
  ],
  authors: [{ name: "Shova" }],
  icons: {
    icon: "/images/logo-emblem.png",
  },
  openGraph: {
    title: "Make Up by Shova | Bridal Makeup Artist in Itahari",
    description:
      "Itahari\u2019s dedicated bridal makeup artist. Flawless HD makeup for your once-in-a-lifetime moment.",
    type: "website",
    images: ["/images/hero-bride.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased bg-ivory text-brown-deep`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
