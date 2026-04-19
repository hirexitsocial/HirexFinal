import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { VerificationGate } from "@/components/VerificationGate";
import { BackgroundFX } from "@/components/BackgroundFX"; // <-- Import it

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
      <body className={`${inter.className} flex min-h-screen bg-black text-white overflow-hidden selection:bg-white selection:text-black`}>
        
        <VerificationGate /> 
        <BackgroundFX /> {/* <-- Add it here! */}
        
        <Sidebar />
        <main className="flex-1 h-screen overflow-y-auto bg-transparent relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}