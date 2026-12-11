import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PwaRegister } from "@/components/PwaRegister";
import { BASE_PATH } from "@/lib/asset";

const bodyAr = localFont({
  src: [
    { path: "../fonts/tajawal-400-ar.woff2", weight: "400", style: "normal" },
    { path: "../fonts/tajawal-500-ar.woff2", weight: "500", style: "normal" },
    { path: "../fonts/tajawal-700-ar.woff2", weight: "700", style: "normal" },
    { path: "../fonts/tajawal-800-ar.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-body-ar",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const bodyLat = localFont({
  src: [
    { path: "../fonts/tajawal-400-latin.woff2", weight: "400", style: "normal" },
    { path: "../fonts/tajawal-500-latin.woff2", weight: "500", style: "normal" },
    { path: "../fonts/tajawal-700-latin.woff2", weight: "700", style: "normal" },
    { path: "../fonts/tajawal-800-latin.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-body-lat",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const displayAr = localFont({
  src: [
    { path: "../fonts/messiri-600-ar.woff2", weight: "600", style: "normal" },
    { path: "../fonts/messiri-700-ar.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-display-ar",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const displayLat = localFont({
  src: [
    { path: "../fonts/messiri-600-latin.woff2", weight: "600", style: "normal" },
    { path: "../fonts/messiri-700-latin.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-display-lat",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const title = "نايترو كيم — منصة كيمياء للثانوية العامة";
const description =
  "ستة أبواب كيمياء للثانوية العامة: شرح مرتب من الصفر، مقدمات صوتية لكل درس، واختبارات بدرجة فورية مع تفسير لكل إجابة. نسخة تجريبية (Demo).";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s | نايترو كيم",
  },
  description,
  applicationName: "Nitro Chem",
  manifest: `${BASE_PATH}/manifest.webmanifest`,
  icons: {
    icon: [
      { url: `${BASE_PATH}/icons/favicon-64.png`, sizes: "64x64", type: "image/png" },
      { url: `${BASE_PATH}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: `${BASE_PATH}/icons/apple-touch-icon.png`, sizes: "180x180" }],
  },
  appleWebApp: { capable: true, title: "Nitro Chem", statusBarStyle: "default" },
  openGraph: {
    title,
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

const langBootstrap = `(function(){try{var l=localStorage.getItem('nitrochem-lang');if(l==='en'){document.documentElement.lang='en';document.documentElement.dir='ltr';}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${bodyAr.variable} ${bodyLat.variable} ${displayAr.variable} ${displayLat.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootstrap }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          تخطَّ إلى المحتوى
        </a>
        <LangProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <PwaRegister />
        </LangProvider>
      </body>
    </html>
  );
}
