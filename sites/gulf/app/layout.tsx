import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "أسعار الخليج: الذهب والهواتف والأجهزة في الإمارات والسعودية",
    template: "%s | أسعار الخليج",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  publisher: SITE.name,
  alternates: { canonical: SITE.url + "/" },
  openGraph: {
    type: "website",
    locale: "ar_AE",
    siteName: SITE.name,
    title: "أسعار الخليج: الذهب والهواتف والأجهزة",
    description: SITE.description,
    url: SITE.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: "-aSzakqlARxJVyJJApJHE4ZryjUBednxMHM5ZlWzUS8",
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#b8860b",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
