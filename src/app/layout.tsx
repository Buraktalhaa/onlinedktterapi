import "@/app/globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Reveal } from "@/components/interactive";
import { site } from "@/content/site";

// Fontlar yerelden: ziyaretçi IP'si üçüncü tarafa gitmez (KVKK).
const serif = localFont({
  src: "./fonts/YoungSerif-Regular.woff2",
  variable: "--font-young-serif",
  weight: "400",
  display: "swap",
});
const sans = localFont({
  src: [
    { path: "./fonts/AtkinsonHyperlegibleNext-VF.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/AtkinsonHyperlegibleNext-Italic-VF.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-atkinson",
  display: "swap",
});

const baslik = "DKT Feyza Şahan | Muğla Dil ve Konuşma Terapisti · Yüz Yüze ve Online";
const aciklama =
  "DKT Feyza Şahan; Muğla'da yüz yüze, Türkiye geneli online dil ve konuşma terapisi. Çocuklar (2 yaş ve üzeri) ve yetişkinler: gecikmiş konuşma, artikülasyon, kekemelik, otizm, afazi. Ön görüşme için WhatsApp, telefon ya da e-postayla ulaşın.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: baslik, template: `%s | ${site.ad}` },
  description: aciklama,
  authors: [{ name: site.ad, url: site.url }],
  creator: site.ad,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: site.url,
    siteName: site.ad,
    title: baslik,
    description: aciklama,
  },
  twitter: { card: "summary_large_image", title: baslik, description: aciklama },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f6f0e6",
};

// Görünme animasyonu yalnızca JS çalışıyorsa devreye girer; ilk boyamadan önce işaretlenir.
const jsIsareti = `if("IntersectionObserver" in window)document.documentElement.classList.add("fs-js")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior: Next, sayfa geçişlerinde yumuşak kaydırmayı kapatır; yeni sayfa en üstten açılır.
    <html lang="tr" className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsIsareti }} />
      </head>
      <body className="fs">
        {children}
        <Reveal />
      </body>
    </html>
  );
}
