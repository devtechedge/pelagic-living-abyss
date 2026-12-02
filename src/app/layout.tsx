import type { Metadata, Viewport } from "next";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const body = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pelagic-living-abyss.vercel.app"),
  title: "PELAGIC: The Living Abyss",
  description: "An interactive 3D deep-sea expedition into a living abyssal trench, built with Next.js and Three.js.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "PELAGIC: The Living Abyss",
    description: "An interactive 3D deep-sea expedition into a living abyssal trench.",
    url: "https://pelagic-living-abyss.vercel.app",
    siteName: "PELAGIC",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PELAGIC: The Living Abyss",
    description: "An interactive 3D deep-sea expedition into a living abyssal trench.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#020810",
};

const themeBoot = `(function(){try{var t=localStorage.getItem('pelagic-theme');if(t!=='light'&&t!=='dark'){t='dark';}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.dataset.theme='dark';document.documentElement.style.colorScheme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${body.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
