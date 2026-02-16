import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { SpeedInsights } from "@vercel/speed-insights/next";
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
        <SpeedInsights />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-1W0TNBKB4Z"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-1W0TNBKB4Z');
          `}
        </Script>
      </body>
    </html>
  );
}
