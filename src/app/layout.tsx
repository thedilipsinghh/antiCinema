import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { Github, Instagram, Linkedin, ExternalLink, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "antiCinema | Modern Movie Booking",
  description: "Experience movie booking with physics-based gravity animations and a minimal design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900 min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <footer className="py-12 px-4 border-t bg-gray-50/50">
          <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
            <div className="flex items-center gap-6">
              <a href="https://github.com/thedilipsinghh" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-2xl border border-gray-100 hover:text-blue-600 hover:shadow-xl hover:shadow-blue-50/50 transition-all group">
                <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://www.instagram.com/thedilipsinghh" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-2xl border border-gray-100 hover:text-pink-600 hover:shadow-xl hover:shadow-pink-50/50 transition-all group">
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://www.linkedin.com/in/thedilipsinghh" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-2xl border border-gray-100 hover:text-blue-700 hover:shadow-xl hover:shadow-blue-50/50 transition-all group">
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://vercel.com/dilip-singhs-projects-226bb89b" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-2xl border border-gray-100 hover:text-black hover:shadow-xl hover:shadow-gray-100 transition-all group">
                <ExternalLink className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex items-center gap-2 text-gray-400 font-medium mb-2">
                <MapPin className="w-4 h-4" />
                <span>Aurangabad</span>
              </div>
              <p className="text-sm font-bold text-gray-900 tracking-tight">anti<span className="text-blue-600">Cinema</span></p>
              <p className="text-xs text-gray-500 font-medium tracking-wide leading-relaxed">
                © 2026 antiCinema. All rights reserved to thedilipsingh.<br />
                Crafted with Zero Gravity UI.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
