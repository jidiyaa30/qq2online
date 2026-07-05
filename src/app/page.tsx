import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  title: "QQ2 Game – Download APK, Register, Login & Play 500+ Games on Android 2026",
  description: "QQ2 Game is the ultimate Android gaming platform with 500+ premium games. Download the latest QQ2 APK for free, create your account in 60 seconds, and unlock daily rewards. Your complete QQ2 Gaming guide for 2026.",
  keywords: ["QQ2 Game", "QQ2", "qq2game", "qq2online", "QQ2 APK", "QQ2 App", "QQ2 Download", "QQ2 Game Download", "QQ2 Game APK", "QQ2 Game Login", "QQ2 Game Register", "QQ2 Game Android", "QQ2 Game 2026", "QQ2 Gaming"],
  openGraph: {
    title: "QQ2 Game – Download APK, Register & Play 500+ Games | Complete Guide 2026",
    description: "Your complete guide to QQ2 Game. Download the latest QQ2 APK for free, register in 60 seconds, and explore 500+ premium games on Android.",
    url: "https://qq2online.com",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "QQ2 Game – Premium Android Gaming Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "QQ2 Game – Download APK, Register & Play 500+ Games | Complete Guide 2026",
    description: "Your complete guide to QQ2 Game. Download the latest QQ2 APK for free, register in 60 seconds, and explore 500+ premium games on Android.",
    images: ["/og-image.png"],
  },
  alternates: { canonical: "https://qq2online.com" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "What is QQ2 Game and how does it work?", acceptedAnswer: { "@type": "Answer", text: "QQ2 Game is a premium Android gaming platform offering 500+ games across categories like slots, live tables, sports, and arcade. Download the APK, create a free account, and start playing instantly." } },
    { "@type": "Question", name: "Is QQ2 Game free to download and use?", acceptedAnswer: { "@type": "Answer", text: "Yes, the QQ2 Game APK is completely free to download and install. Creating an account costs nothing, and new players receive a welcome bonus to get started." } },
    { "@type": "Question", name: "How do I create an QQ2 Game account?", acceptedAnswer: { "@type": "Answer", text: "Open the QQ2 app, tap Register, enter your mobile number or email, set a password, verify via OTP, and your account is ready in under 60 seconds." } },
    { "@type": "Question", name: "Is my personal information safe on QQ2 Game?", acceptedAnswer: { "@type": "Answer", text: "Absolutely. QQ2 Game uses 256-bit SSL encryption, secure servers, and multi-factor authentication to protect all user data and transactions." } },
    { "@type": "Question", name: "What devices are compatible with QQ2 Game?", acceptedAnswer: { "@type": "Answer", text: "QQ2 Game runs on any Android device with Android 5.0 or higher, at least 2GB RAM, and 60MB of free storage." } },
    { "@type": "Question", name: "How do I login to QQ2 Game?", acceptedAnswer: { "@type": "Answer", text: "Use your registered mobile number and password to login. QQ2 Game also supports OTP-based login for quick access. If you forget your password, use the forgot password option to reset it." } },
    { "@type": "Question", name: "Can I withdraw my bonus money from QQ2 Game?", acceptedAnswer: { "@type": "Answer", text: "Bonus usage depends on the app terms. Usually, bonus amounts must be wagered before withdrawal. Check the QQ2 Game app for current bonus terms and withdrawal requirements." } },
    { "@type": "Question", name: "Is QQ2 Game available on the Play Store?", acceptedAnswer: { "@type": "Answer", text: "Currently, QQ2 Game is available via direct APK download from the official website. This allows faster updates and the full feature set without Play Store restrictions." } },
    { "@type": "Question", name: "What payment methods does QQ2 Game support?", acceptedAnswer: { "@type": "Answer", text: "QQ2 Game supports UPI (PhonePe, GPay, Paytm), Net Banking, and IMPS for both deposits and withdrawals. Transactions are fast, secure, and have no hidden charges." } },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <HomePage />
    </>
  );
}
