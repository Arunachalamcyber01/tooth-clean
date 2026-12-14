import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { CLINIC, FAQS, DEMO_MODE } from "@/data/clinic";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], style: ["italic", "normal"], variable: "--font-fraunces", display: "swap" });

const title = `${CLINIC.name} — Teeth Cleaning & Dental Clinic in ${CLINIC.area}, ${CLINIC.city}`;
const description = `Painless scaling & polishing from ₹1,200, whitening, root canal, braces and kids dentistry at ${CLINIC.name}, ${CLINIC.city}. Book on WhatsApp — evening slots available.`;

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC.siteUrl),
  title,
  description,
  keywords: [
    "teeth cleaning Chennai",
    "scaling and polishing Chennai",
    "dentist near me",
    "dental clinic Chennai",
    "teeth whitening Chennai",
    "root canal treatment Chennai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: CLINIC.siteUrl,
    siteName: CLINIC.name,
    locale: "en_IN",
    type: "website",
  },
  // demo copies (sample reviews, placeholder phone) must not appear in Google
  robots: DEMO_MODE ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#04202b",
};

/** Structured data so Google understands this is a dentist (helps local SEO / Maps). */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dentist",
      name: CLINIC.name,
      description,
      url: CLINIC.siteUrl,
      telephone: CLINIC.phoneTel,
      email: CLINIC.email,
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: CLINIC.street,
        addressLocality: CLINIC.city,
        addressRegion: CLINIC.state,
        postalCode: CLINIC.pincode,
        addressCountry: "IN",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "10:00",
          closes: "21:00",
        },
      ],
      medicalSpecialty: "Dentistry",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
