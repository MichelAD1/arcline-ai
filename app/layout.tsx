import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arcline AI — Smarter Systems, Faster Growth",
  description:
    "We automate manual processes and build custom software so your team can focus on what matters. Based in Lebanon.",
  keywords: [
    "AI automation",
    "process optimization",
    "custom software",
    "Lebanon",
    "business automation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#050505] text-[#f0f0f0] noise-overlay">
        {children}
      </body>
    </html>
  );
}
