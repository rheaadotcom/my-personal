import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  fallback: ["system-ui", "sans-serif"],
});

const caveat = localFont({
  src: "./fonts/Caveat-Variable.ttf",
  variable: "--font-handwritten",
  weight: "400 700",
  fallback: ["cursive"],
});

export const metadata: Metadata = {
  title: "Riya Bhardwaj — Portfolio",
  description: "Portfolio of Riya Bhardwaj, a Computer Science and Engineering student.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${caveat.variable}`}>{children}</body>
    </html>
  );
}
