import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: {
    default: "ZG Thrift and Credit Co-operative Society | Nalbari",
    template: "%s | ZG Thrift and Credit"
  },
  description: "Empowering our community through financial inclusion, community savings, and affordable credit solutions. Based in Nalbari, Assam. Reg No: CNTC.413/2025-2026/45",
  keywords: ["Thrift and Credit", "Co-operative Society", "Nalbari", "Assam", "Savings", "Loans", "FD", "RD", "Financial Inclusion"],
  openGraph: {
    title: "ZG Thrift and Credit Co-operative Society",
    description: "Empowering our community through financial inclusion, community savings, and affordable credit solutions in Nalbari.",
    url: "https://www.zgthrift.com",
    siteName: "ZG Thrift and Credit",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org structured data for LocalBusiness
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "ZG Thrift and Credit Co-operative Society",
    "description": "Financial inclusion, community savings, and affordable credit for members.",
    "url": "https://www.zgthrift.com",
    "telephone": "+91 98648 50992",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Vill-No-1 Kandhbari",
      "addressLocality": "Mukalmua",
      "addressRegion": "Assam",
      "postalCode": "781126",
      "addressCountry": "IN"
    },
    "location": {
      "@type": "Place",
      "name": "Nalbari District"
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body 
        className={`${outfit.variable} ${playfair.variable} antialiased flex flex-col min-h-screen mesh-bg`}
        suppressHydrationWarning
      >
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
