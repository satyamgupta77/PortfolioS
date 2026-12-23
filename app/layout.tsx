import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { SpeedInsights } from "@vercel/speed-insights/next";

const playfair = Playfair_Display({ subsets: ["latin"] });

const title = "Satyam Gupta | Full Stack Developer";
const description =
  "Full Stack Developer in Mumbai. I build web platforms with Next.js and Node.js, and mobile apps with React Native.";

export const metadata: Metadata = {
  metadataBase: new URL("https://satyam-portfolio-kappa.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Satyam Gupta", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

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
