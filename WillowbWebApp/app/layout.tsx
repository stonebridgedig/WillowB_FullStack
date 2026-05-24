import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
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
  title: "Willow B Farm",
  description:
    "Fresh from the farm — quality produce, recipes, and news from Willow B Farm.",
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
      <body className="min-h-full flex flex-col bg-stone-50">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-green-900 text-green-200 py-10 px-4">
          <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-2 font-semibold text-white text-base">
              <span className="text-amber-400">🌿</span>
              <span>Willow B Farm</span>
            </div>
            <p className="text-green-400">
              © 2026 Willow B Farm. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
