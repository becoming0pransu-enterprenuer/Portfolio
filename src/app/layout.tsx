import type { Metadata, Viewport } from "next";
import { DM_Mono, Instrument_Serif, Inter } from "next/font/google";
import {
  certifications,
  contactData,
  publications,
  siteConfig,
} from "@/data/portfolio";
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
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "PRANSU / BUILDS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
};

const sameAsProfiles = [
  contactData.linkedin,
  contactData.instagram,
  contactData.x,
  contactData.medium,
  contactData.campusConnectUrl,
  contactData.github,
].filter(Boolean);

const primaryPublication = publications[0];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: "Pransu Mishra",
      alternateName: "PRANSU / BUILDS",
      url: siteConfig.url,
      image: `${siteConfig.url}/pransu.jpg`,
      email: contactData.email,
      jobTitle: ["Software Developer", "Researcher", "Co-Founder"],
      worksFor: {
        "@type": "Organization",
        name: "Campus Connect",
        url: contactData.campusConnectUrl,
      },
      description: siteConfig.description,
      knowsAbout: [
        "Ethical AI",
        "Indian Knowledge Systems",
        "IoT",
        "Full-stack development",
      ],
      hasCredential: certifications.map((cert) => ({
        "@type": "EducationalOccupationalCredential",
        name: cert.title,
        credentialCategory: "certificate",
        url: cert.credentialUrl,
        recognizedBy: {
          "@type": "Organization",
          name: cert.issuer,
        },
      })),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "India",
      },
      sameAs: sameAsProfiles,
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: "PRANSU / BUILDS — Pransu Mishra",
      url: siteConfig.url,
      publisher: { "@id": `${siteConfig.url}/#person` },
    },
    ...(primaryPublication
      ? [
          {
            "@type": "ScholarlyArticle",
            name: primaryPublication.title,
            author: [
              { "@id": `${siteConfig.url}/#person` },
              {
                "@type": "Person",
                name: primaryPublication.authors[1] ?? "Aditya Vijayshankar Mishra",
              },
            ],
            datePublished: primaryPublication.publishedDate,
            inLanguage: "en",
            url: primaryPublication.doiUrl,
            identifier: {
              "@type": "PropertyValue",
              propertyID: "DOI",
              value: primaryPublication.doi,
            },
            isPartOf: {
              "@type": "Periodical",
              name: primaryPublication.venue,
              issn: primaryPublication.issn,
              volumeNumber: primaryPublication.volume,
              issueNumber: primaryPublication.issue,
            },
            pagination: primaryPublication.pages,
            keywords: primaryPublication.keywords.join(", "),
            isAccessibleForFree: true,
            license: "https://creativecommons.org/licenses/by/4.0/",
          },
        ]
      : []),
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
