import type { Metadata, Viewport } from "next";
import { DM_Mono, Instrument_Serif, Inter } from "next/font/google";
import { SITE } from "@/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: SITE.seoTitle,
  description: SITE.seoDescription,
  keywords: [
    "Pransu Mishra",
    "PRANSU / BUILDS",
    "Pransu Mishra portfolio",
    "Computer Science Student Mumbai",
    "Aspiring AI/ML Engineer",
    "Data Science",
    "MoveON",
    "Project Kavach",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: SITE.seoTitle,
    description: SITE.seoDescription,
    url: SITE.siteUrl,
    siteName: "PRANSU / BUILDS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.seoTitle,
    description: SITE.seoDescription,
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.ownerName,
  alternateName: "PRANSU / BUILDS",
  url: SITE.siteUrl,
  image: `${SITE.siteUrl}${SITE.avatar}`,
  email: SITE.email,
  jobTitle: "Computer Science Student & Aspiring AI/ML Engineer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "B. K. Birla Night College, Kalyan",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kalyan",
    addressRegion: "Maharashtra",
    addressCountry: "India",
  },
  sameAs: [
    "https://www.linkedin.com/in/pransu-mishra-b663873b7",
    "https://github.com/becoming0pransu-enterprenuer",
    "https://www.instagram.com/whyalways.pransu/",
    "https://x.com/becoming_pransu",
    "https://medium.com/@becoming0pransu",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${dmMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-base)] text-[var(--cream)] antialiased">
        <div className="grain" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
