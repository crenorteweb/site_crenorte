import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from 'next/script'
import "./globals.css";
import { SiteContentProvider } from "@/components/SiteContentProvider";

const bancoAmazonia = localFont({
  src: [
    { path: "./fonts/BancoAmazonia-Thin.woff2", weight: "100", style: "normal" },
    { path: "./fonts/BancoAmazonia-ThinItalic.woff2", weight: "100", style: "italic" },
    { path: "./fonts/BancoAmazonia-ExtraLight.woff2", weight: "200", style: "normal" },
    { path: "./fonts/BancoAmazonia-ExtraLightItalic.woff2", weight: "200", style: "italic" },
    { path: "./fonts/BancoAmazonia-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/BancoAmazonia-LightItalic.woff2", weight: "300", style: "italic" },
    { path: "./fonts/BancoAmazonia-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/BancoAmazonia-Italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/BancoAmazonia-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/BancoAmazonia-MediumItalic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/BancoAmazonia-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/BancoAmazonia-SemiBoldItalic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/BancoAmazonia-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/BancoAmazonia-BoldItalic.woff2", weight: "700", style: "italic" },
    { path: "./fonts/BancoAmazonia-ExtraBold.woff2", weight: "800", style: "normal" },
    { path: "./fonts/BancoAmazonia-ExtraBoldItalic.woff2", weight: "800", style: "italic" },
    { path: "./fonts/BancoAmazonia-Black.woff2", weight: "900", style: "normal" },
    { path: "./fonts/BancoAmazonia-BlackItalic.woff2", weight: "900", style: "italic" },
  ],
  variable: "--font-banco-amazonia",
});

const bancoAmazoniaTexto = localFont({
  src: [
    { path: "./fonts/BancoAmazoniaTexto-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/BancoAmazoniaTexto-LightItalic.woff2", weight: "300", style: "italic" },
    { path: "./fonts/BancoAmazoniaTexto-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/BancoAmazoniaTexto-Italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/BancoAmazoniaTexto-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/BancoAmazoniaTexto-MediumItalic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/BancoAmazoniaTexto-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/BancoAmazoniaTexto-SemiBoldItalic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/BancoAmazoniaTexto-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/BancoAmazoniaTexto-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-banco-amazonia-texto",
});

export const metadata: Metadata = {
  title: "Crenorte",
  robots: process.env.NEXT_PUBLIC_SITE_ENV === "development" ? { index: false, follow: false } : undefined,
  description: "Exclusivo para mulheres inscritas no cad único do governo federal.",
  other: {
    "facebook-domain-verification": "gfdiy9ftdhcm70exqmxtzarx8b4whr",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        {process.env.NEXT_PUBLIC_SITE_ENV !== "development" && <>
        <Script id="meta-pixel" strategy="beforeInteractive">
        {"!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init', '1450709972666497');fbq('track', 'PageView');"}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1450709972666497&ev=PageView&noscript=1"
          />
        </noscript>
        </>}
      </head>
      <body className={`${bancoAmazonia.variable} ${bancoAmazoniaTexto.variable} font-banco-amazonia-texto antialiased text-brand-dark bg-brand-bg`}>
        {process.env.NEXT_PUBLIC_SITE_ENV === "development" && <div role="note" className="bg-amber-100 px-4 py-2 text-center text-xs text-amber-950">Ambiente de desenvolvimento · dados de demonstração</div>}
        <SiteContentProvider>{children}</SiteContentProvider>
      </body>
    </html>
  );
}
