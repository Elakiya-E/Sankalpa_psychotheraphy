import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Script from "next/script";
import { ToastProvider } from "@/components/Toast";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Sankalpa Counseling | Premium Psychotherapy & Counseling in Tamil Nadu",
    description: "A premium modern therapy private practice providing emotionally safe, calming, and professional psychotherapy and counseling.",
    keywords: "therapy, counseling, psychotherapy, mental health, Tamil Nadu, emotional wellness, Sankalpa Counseling",
    icons: {
      icon: "/images/LOTO.png",
      shortcut: "/images/LOTO.png",
      apple: "/images/LOTO.png"
    },
    openGraph: {
      images: [],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = null;

  return (
    <html lang="en">
      <head>
        {/* Temporarily commented out GA to troubleshoot hangs */}
        {/* <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script> */}
      </head>
      <body>
        <ToastProvider>
          <Navigation settings={settings || undefined} />
          <main style={{ paddingTop: '80px' }}>
            {children}
          </main>
          <Footer settings={settings || undefined} />
        </ToastProvider>
      </body>
    </html>
  );
}
