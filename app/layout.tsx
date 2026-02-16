import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import SmoothScroll from "@/components/ui/SmoothScroll";
const playfair = Playfair_Display({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Satyam Gupta | Full Stack Developer",
  description: "Portfolio of Satyam Gupta, a passionate Full Stack Developer specializing in React, Node.js, and modern web technologies.",
};

import ScrollProgress from "@/components/ui/ScrollProgress";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.className} bg-black text-white antialiased overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200`}>
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          <main className="relative z-10">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
