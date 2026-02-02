import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.flowpayos.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FlowPayOS - Agentic Payment Infrastructure",
    template: "%s | FlowPayOS",
  },
  description: "Let AI agents and users express payment intent in natural language and execute deterministically across any rail. Intent to execution, instantly. Built on NEAR Protocol and Chainlink.",
  keywords: [
    "FlowPayOS",
    "agentic payments",
    "payment infrastructure",
    "AI payments",
    "natural language payments",
    "intent-based payments",
    "NEAR Protocol",
    "Chainlink",
    "x402",
    "fintech",
    "payment API",
    "crypto payments",
    "fiat payments",
    "payment orchestration",
    "programmable payments",
    "conditional payments",
    "Web3 payments",
    "blockchain payments",
    "payment automation",
    "AI agents",
  ],
  authors: [{ name: "FlowPayOS Team", url: siteUrl }],
  creator: "FlowPayOS",
  publisher: "FlowPayOS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/FlowPayOS-logo.png", sizes: "any" },
      { url: "/FlowPayOS-logo.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/FlowPayOS-logo.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "FlowPayOS",
    title: "FlowPayOS - Agentic Payment Infrastructure",
    description: "Let AI agents and users express payment intent in natural language and execute deterministically across any rail. Intent to execution, instantly.",
    images: [
      {
        url: "/FlowPayOS-logo.png",
        width: 1200,
        height: 630,
        alt: "FlowPayOS - Agentic Payment Infrastructure",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@flowpayos",
    creator: "@flowpayos",
    title: "FlowPayOS - Agentic Payment Infrastructure",
    description: "Let AI agents and users express payment intent in natural language and execute deterministically across any rail.",
    images: ["/FlowPayOS-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FlowPayOS",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    description:
      "Agentic payment infrastructure that lets AI agents and users express payment intent in natural language and execute deterministically across any rail.",
    url: "https://www.flowpayos.com",
    image: "https://www.flowpayos.com/FlowPayOS-logo.png",
    author: {
      "@type": "Organization",
      name: "FlowPayOS",
      url: "https://www.flowpayos.com",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    featureList: [
      "Natural language payment intent",
      "AI agent support",
      "Multi-rail execution (Fiat & Crypto)",
      "NEAR Protocol integration",
      "Chainlink automation",
      "x402 payment gating",
      "Real-time settlement",
      "Conditional payments",
    ],
    keywords:
      "agentic payments, AI payments, payment infrastructure, NEAR Protocol, Chainlink, fintech, payment API",
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FlowPayOS",
    url: "https://www.flowpayos.com",
    logo: "https://www.flowpayos.com/FlowPayOS-logo.png",
    description:
      "Agentic payment infrastructure for AI agents and developers.",
    sameAs: [
      "https://twitter.com/flowpayos",
      "https://github.com/flowpayos",
      "https://linkedin.com/company/flowpayos",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@flowpayos.com",
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
