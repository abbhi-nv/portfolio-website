import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abhinav | Portfolio",
  description: "My personal portfolio website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#020617] text-white overflow-x-hidden">

  {/* BACKGROUND */}
  <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_top,_#1e3a8a,_#020617)]"></div>

  {/* NAVBAR */}
  <div className="relative z-50">
    <Navbar />
  </div>

  {/* MAIN */}
  <main className="pt-20 flex-1 relative z-10">
    {children}
  </main>

</body>
    </html>
  );
}