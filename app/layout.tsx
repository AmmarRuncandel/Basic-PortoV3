import type { Metadata, Viewport } from "next";
import { Italiana, Overpass } from "next/font/google";
import { profile, siteUrl, socials } from "@/data/profile";
import { ClearLegacyCache } from "@/components/ClearLegacyCache";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const overpass = Overpass({ subsets: ["latin"], variable: "--font-overpass" });
const italiana = Italiana({ subsets: ["latin"], weight: "400", variable: "--font-italiana" });

const title = `${profile.name}, ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.summary,
  authors: [{ name: profile.fullName }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: profile.name,
    title,
    description: profile.summary,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafcfd" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1826" },
  ],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: profile.role,
  url: siteUrl,
  affiliation: { "@type": "CollegeOrUniversity", name: "Universitas Siliwangi" },
  address: { "@type": "PostalAddress", addressLocality: "Tasikmalaya", addressCountry: "ID" },
  sameAs: socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${overpass.variable} ${italiana.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#isi"
          className="btn btn-solid fixed left-4 top-3 z-50 -translate-y-20 focus:translate-y-0 print:hidden"
        >
          Langsung ke isi
        </a>
        {children}
        <ClearLegacyCache />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
