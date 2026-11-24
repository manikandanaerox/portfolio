import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: `${profile.name} | Propulsion & UAV Engineering`,
  description: "MSc Propulsion & Energetics student at ISAE-ENSMA: heat-transfer research, propulsion and CFD, and award-winning autonomous UAVs. Seeking a 6-month end-of-studies internship from 1 March 2027.",
  openGraph: { title: `${profile.name} | Propulsion & UAV Engineering`, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#0d0e10",
  viewportFit: "cover",
};

// Runs before paint so the stored or system theme applies with no flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${archivo.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* The launch vehicle for the hero: start fetching it with the page, not after hydration. */}
        <link rel="preload" href="/models/sls.glb" as="fetch" type="model/gltf-binary" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
