import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/footer";
import SessionProviderWrapper from "@/components/providers/session-providers";
import { Toaster } from "sonner";
import Header from "@/components/layout/header/index";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TrendStore",
  description: "Discover the latest trends in fashion",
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
      <body className="min-h-full flex flex-col bg-slate-50 text-gray-900">
        <SessionProviderWrapper>
          <Header />
          <main className="flex-1">{children} </main>
          <Footer />
           <Toaster
            richColors
            position="top-right"
          />
        </SessionProviderWrapper>
      </body>
    </html>
  );
}