import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Sparkles, Bookmark, Plus, Theater, User } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VibeCheck Cinema",
  description: "Personalized movie recommendations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#09090B] text-white min-h-screen pb-24`}
      >
        <main>{children}</main>
        
        <nav className="fixed bottom-0 left-0 right-0 bg-[#0F0F17]/95 backdrop-blur-lg border-t border-white/5 px-6 pt-3 pb-8 z-50">
          <div className="max-w-md mx-auto flex justify-between items-end">
            <Link href="/" className="flex flex-col items-center gap-1.5 text-white/50 hover:text-white transition-colors">
              <Sparkles size={22} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Discover</span>
            </Link>
            <Link href="/watchlist" className="flex flex-col items-center gap-1.5 text-white/50 hover:text-white transition-colors">
              <Bookmark size={22} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Watchlist</span>
            </Link>
            <Link href="/vibe-check" className="flex flex-col items-center justify-center -mb-4 bg-purple-600 w-14 h-14 rounded-2xl shadow-lg shadow-purple-600/30 text-white transform hover:scale-105 transition-transform">
              <Plus size={32} />
              <span className="sr-only">Vibe Check</span>
            </Link>
            <Link href="/moods" className="flex flex-col items-center gap-1.5 text-white/50 hover:text-white transition-colors">
              <Theater size={22} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Moods</span>
            </Link>
            <Link href="/account" className="flex flex-col items-center gap-1.5 text-white/50 hover:text-white transition-colors">
              <User size={22} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Account</span>
            </Link>
          </div>
        </nav>
      </body>
    </html>
  );
}
