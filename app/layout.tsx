import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Erick Overseas Migration | Your Trusted Partner for Global Migration",
  description: "Erick Overseas Migration is your premier immigration consultant in Dubai. Get professional assistance with Work Visas, Student Visas, PR Assistance, and Visit Visas for Canada, Australia, UK, Europe, and USA.",
  keywords: ["Immigration Dubai", "Canada PR", "Australia Visa", "UK Skilled Worker", "Overseas Migration Dubai", "Erick Overseas"],
  authors: [{ name: "Erick Overseas Migration" }],
  openGraph: {
    title: "Erick Overseas Migration | Your Trusted Partner for Global Migration",
    description: "Turning Your Overseas Dreams Into Reality. Leading migration & visa services in Dubai.",
    type: "website",
    locale: "en_AE",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
