import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bella Snatched | Premium Luxury Shapewear for Effortless Confidence",
  description: "Discover Bella Snatched, India's premier luxury shapewear brand. Sculpt your silhouette, feel confident, and embrace your beauty. High-quality body shapers, waist trainers, and bodysuits. Place orders directly via WhatsApp.",
  metadataBase: new URL("https://livico.in"),
  keywords: ["shapewear", "premium shapewear", "waist trainer India", "body shaper women", "tummy shaper", "shaping bodysuit", "Bella Snatched", "luxury shapewear"],
  authors: [{ name: "Bella Snatched" }],
  openGraph: {
    title: "Bella Snatched | Premium Luxury Shapewear",
    description: "Sculpt your silhouette with premium comfort. High-quality body shapers, waist trainers, and bodysuits. Order directly via WhatsApp.",
    url: "https://livico.in",
    siteName: "Bella Snatched",
    images: [
      {
        url: "/hero_lifestyle.png",
        width: 1200,
        height: 630,
        alt: "Bella Snatched Premium Shapewear",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bella Snatched | Premium Luxury Shapewear",
    description: "Sculpt your silhouette with premium comfort. High-quality body shapers, waist trainers, and bodysuits. Order directly via WhatsApp.",
    images: ["/hero_lifestyle.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Bella Snatched",
    "image": "https://livico.in/hero_lifestyle.png",
    "@id": "https://livico.in/#organization",
    "url": "https://livico.in",
    "telephone": "+919310345873",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "H-II-22, Tigri J.J Colony",
      "addressLocality": "New Delhi",
      "postalCode": "110080",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "28.5144",
      "longitude": "77.2511"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "09:00",
      "closes": "21:00"
    },
    "sameAs": [
      "https://www.instagram.com/bellasnatched"
    ]
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#FCFCFC] text-black">
        {children}
      </body>
    </html>
  );
}
