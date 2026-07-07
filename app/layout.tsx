import type { Metadata } from "next";
import { Geist, Geist_Mono, Shippori_Mincho, Bangers, Yusei_Magic } from "next/font/google";
import "./globals.css";
import IntroCurtain from "@/components/IntroCurtain";
import ThemeManager from "@/components/theme/ThemeManager";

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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${mincho.variable} ${bangers.variable} ${yuseiMagic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Pre-paint, runs before first paint so there is no flash:
            1. apply the stored character theme to <html data-theme>
            2. hide the server-rendered curtain for returning visitors
            (first-timers, and ?intro, keep the curtain and play it). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement,V={naruto:1,sasuke:1,kakashi:1,sakura:1,rocklee:1,mightguy:1,madara:1,itachi:1,minato:1,thirdhokage:1},t='naruto';try{var st=JSON.parse(localStorage.getItem('naruto:settings')||'{}');if(st&&V[st.theme])t=st.theme}catch(e){}d.setAttribute('data-theme',t);var f=location.search.indexOf('intro')!==-1,s=sessionStorage.getItem('naruto:intro-seen'),r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!f&&(s||r)){d.classList.add('intro-skip')}}catch(e){}",
          }}
        />
        <ThemeManager />
        <IntroCurtain />
        {children}
      </body>
    </html>
  );
}
