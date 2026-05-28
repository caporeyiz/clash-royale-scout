import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clash Royale Scout — Opponent Prep Platform",
  description:
    "Professional Clash Royale scouting. Predicts opponent decks with a probability engine and recommends the optimal counter for Bo3/Bo5/Bo7 formats.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body
        className="font-sans antialiased"
        style={{
          fontFamily:
            "var(--font-inter), Inter, system-ui, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
