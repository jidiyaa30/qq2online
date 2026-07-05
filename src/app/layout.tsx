import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://qq2online.com"),
  title: {
    default: "QQ2 Game – Download APK, Login, Register & Complete Guide 2026",
    template: "%s | QQ2 Game",
  },
  description:
    "QQ2 Game is a premium Android gaming platform with 500+ games. Download the latest QQ2 APK, register your account, login securely, and explore exclusive rewards. The ultimate QQ2 Gaming guide for 2026.",
  keywords: [
    "QQ2 Game",
    "QQ2",
    "QQ2 APK",
    "QQ2 App",
    "QQ2 Game Download",
    "QQ2 Game APK",
    "Download QQ2",
    "QQ2 Game Login",
    "QQ2 Game Register",
    "QQ2 Game Features",
    "QQ2 Game 2026",
    "QQ2 Android",
    "QQ2 Gaming",
    "QQ2 Download APK",
    "qq2game",
    "qq2online",
  ],
  authors: [{ name: "qq2online.com" }],
  creator: "qq2online.com",
  publisher: "qq2online.com",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://qq2online.com",
    siteName: "QQ2 Game",
    title: "QQ2 Game – Download APK, Login, Register & Complete Guide 2026",
    description:
      "QQ2 Game is a premium Android gaming platform. Download the latest QQ2 APK, register, login, and explore features & exclusive rewards.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "QQ2 Game",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QQ2 Game – Download APK, Login, Register & Complete Guide 2026",
    description:
      "QQ2 Game is a premium Android gaming platform. Download the latest QQ2 APK, register, login, and explore features & exclusive rewards.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "tkGjSFwQ7d_fU5V8vLiKvdsjeNB_JmW2bsU_PVZr578",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://qq2online.com/#website",
      url: "https://qq2online.com",
      name: "QQ2 Game",
      description:
        "QQ2 Game is a premium Android gaming platform. Download APK, register, login, and explore features.",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://qq2online.com/?s={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://qq2online.com/#organization",
      name: "QQ2 Game",
      url: "https://qq2online.com",
      logo: "https://qq2online.com/logo.webp",
      sameAs: [
        "https://www.facebook.com/qq2game",
        "https://t.me/qq2game"
      ],
    },
    {
      "@type": "SoftwareApplication",
      name: "QQ2 Game",
      operatingSystem: "Android",
      applicationCategory: "GameApplication",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        ratingCount: "12547",
        bestRating: "5",
        worstRating: "1",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <GoogleAnalytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
