import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import {
  certifications,
  contactData,
  publications,
  siteConfig,
} from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07090d",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "Pransu Mishra Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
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
      name: "Pransu Mishra Portfolio",
      url: siteConfig.url,
      publisher: {
        "@id": `${siteConfig.url}/#person`,
      },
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased selection:bg-[var(--blue)]/30 selection:text-white">
        {/* Hidden shared SVG gradient for Instagram brand icon */}
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          className="pointer-events-none absolute"
        >
          <defs>
            <linearGradient
              id="pransu-ig-gradient"
              x1="0%"
              y1="100%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#F58529" />
              <stop offset="35%" stopColor="#DD2A7B" />
              <stop offset="70%" stopColor="#8134AF" />
              <stop offset="100%" stopColor="#515BD4" />
            </linearGradient>
          </defs>
        </svg>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
