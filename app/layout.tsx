import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { VerificationGate } from "@/components/VerificationGate"; // <-- New Import

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Devkraft Ecosystem",
  description: "Professional network and marketplace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} flex min-h-screen bg-black text-white overflow-hidden`}>
        
        {/* The Gatekeeper - Completely blocks the UI until isVerified is true */}
        <VerificationGate /> 
        
        <Sidebar />
        <main className="flex-1 h-screen overflow-y-auto bg-black relative">
          {children}
        </main>
      </body>
    </html>
  );
}