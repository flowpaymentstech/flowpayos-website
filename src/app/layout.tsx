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

export const metadata: Metadata = {
  title: "FlowPayOS - Agentic Payment Infrastructure",
  description: "Let AI agents and users express payment intent in natural language and execute deterministically across any rail. Intent to execution, instantly.",
  keywords: ["payments", "fintech", "AI", "agentic", "infrastructure", "NEAR", "Chainlink", "x402"],
  icons: {
    icon: "/FlowPayOS-logo.png",
    apple: "/FlowPayOS-logo.png",
  },
  openGraph: {
    title: "FlowPayOS - Agentic Payment Infrastructure",
    description: "Let AI agents and users express payment intent in natural language and execute deterministically across any rail.",
    type: "website",
    images: ["/FlowPayOS-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
