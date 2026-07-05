import type { Metadata } from "next";
import { Geist, Geist_Mono, Shippori_Mincho, Bangers, Yusei_Magic } from "next/font/google";
import "./globals.css";
import IntroCurtain from "@/components/IntroCurtain";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const mincho = Shippori_Mincho({
  variable: "--font-mincho",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

const bangers = Bangers({
  variable: "--font-bangers",
  weight: "400",
  subsets: ["latin"],
});

const yuseiMagic = Yusei_Magic({
  variable: "--font-yusei-magic",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NARUTO — 忍びの道 · The Way of the Shinobi",
  description:
    "A fan-made shrine for Naruto fans — shinobi, jutsu and ninja wisdom, painted in ink and vermillion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${mincho.variable} ${bangers.variable} ${yuseiMagic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Pre-paint: hide the server-rendered curtain for returning visitors so
            it never flashes. First-timers (and ?intro) keep it and play it. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var f=location.search.indexOf('intro')!==-1,s=sessionStorage.getItem('naruto:intro-seen'),r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!f&&(s||r)){document.documentElement.classList.add('intro-skip')}}catch(e){}",
          }}
        />
        <IntroCurtain />
        {children}
      </body>
    </html>
  );
}
