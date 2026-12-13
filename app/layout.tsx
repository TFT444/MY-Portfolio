import type { Metadata } from "next";
import { Space_Mono, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { profile, publications } from "@/lib/data";

const SITE = "https://tanvirfarhad.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: profile.name,
      jobTitle: profile.title,
      description: profile.tagline,
      email: `mailto:${profile.email}`,
      url: SITE,
      address: {
        "@type": "PostalAddress",
        addressLocality: "London",
        addressCountry: "GB",
      },
      sameAs: [profile.github, profile.linkedin],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Ulster University",
      },
      knowsAbout: [
        "Cloud Security",
        "Cloud Security Posture Management",
        "Vulnerability Management",
        "DevSecOps",
        "Detection Engineering",
        "AI Security",
        "Microsoft Sentinel",
        "MITRE ATT&CK",
        "Incident Response",
      ],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: "Microsoft Certified: Cloud and AI Security Engineer Associate",
        credentialCategory: "ProfessionalCertification",
        url: "https://learn.microsoft.com/api/credentials/share/en-us/TanvirFarhad-1699/A4481905249FFA0F?sharingId=7B415E84417ECE1F",
        recognizedBy: { "@type": "Organization", name: "Microsoft" },
      },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE}/#webpage`,
      url: SITE,
      name: `${profile.name} | ${profile.title}`,
      inLanguage: "en",
      about: { "@id": `${SITE}/#person` },
    },
    ...publications.map((p) => ({
      "@type": "CreativeWork",
      name: p.title,
      author: { "@id": `${SITE}/#person` },
      datePublished: p.year,
      publisher: { "@type": "Organization", name: p.publisher },
      sameAs: p.doi,
    })),
  ],
};

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tanvirfarhad.vercel.app"),
  title: `${profile.name} | ${profile.title}`,
  description: profile.bio,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${profile.name} | ${profile.title}`,
    description: profile.tagline,
    url: "https://tanvirfarhad.vercel.app",
    siteName: `${profile.name} Portfolio`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.title}`,
    description: profile.tagline,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${plexMono.variable}`}>
      <body
        style={
          {
            "--font-display": "var(--font-space-mono), monospace",
            "--font-mono": "var(--font-plex-mono), monospace",
          } as React.CSSProperties
        }
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
