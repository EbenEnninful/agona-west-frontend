// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { fetchFromDjango } from "@/lib/api";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer"; // 1. Import the Footer

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Agona West Municipal Assembly",
  description: "Official portal for the Agona West Municipal Assembly.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch global settings ONCE at the layout level
  const settingsData = await fetchFromDjango('settings', ['settings']);
  const siteInfo = settingsData[0] || null;

  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900 flex flex-col min-h-screen`}>
        
        {/* Pass the data into the Header */}
        <Header siteInfo={siteInfo} />
        
        {/* Main Content Area */}
        <main className="flex-grow">
          {children}
        </main>
        
        {/* 2. Pass the data into the Footer */}
        <Footer siteInfo={siteInfo} />
        
      </body>
    </html>
  );
}