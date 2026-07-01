import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://daenn.gg"),

  title: {
    default: "DAENNN | High Elo League of Legends & TFT Services",
    template: "%s | DAENNN",
  },

  description:
    "Independent High Elo League of Legends & Teamfight Tactics player. Professional boosting, coaching, placement matches and account services. Contact through Discord or view my Eldorado profile.",

  keywords: [
    "League of Legends",
    "LoL Boost",
    "TFT Boost",
    "League Coaching",
    "High Elo",
    "DAENNN",
    "League Services",
    "TFT Coaching",
    "Competitive Gaming",
  ],

  authors: [
    {
      name: "DAENNN",
    },
  ],

  creator: "DAENNN",

  applicationName: "DAENNN",

  openGraph: {
    title: "DAENNN | High Elo League of Legends & TFT Services",
    description:
      "Professional League of Legends & TFT services. View my Eldorado profile or contact me on Discord.",
    type: "website",
    locale: "en_US",
    siteName: "DAENNN",
    images: [
      {
        url: "/hero.webp",
        width: 1920,
        height: 1080,
        alt: "DAENNN",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "DAENNN",
    description:
      "Independent High Elo League of Legends & TFT Player",
    images: ["/hero.webp"],
  },

  icons: {
    icon: "/logo-icon.webp",
    shortcut: "/logo-icon.webp",
    apple: "/logo-icon.webp",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}