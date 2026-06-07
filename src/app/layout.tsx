import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "@/components/Sidebar";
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
  title: "NexusEdu | Student Dashboard",
  description: "Futuristic, highly animated Next-Gen Student Dashboard powered by Next.js & Supabase.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col md:flex-row font-sans pb-16 md:pb-0">
        <Sidebar />
        <div className="flex-1 min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}

