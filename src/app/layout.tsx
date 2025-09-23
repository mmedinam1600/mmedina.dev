import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#10B981' },
    { media: '(prefers-color-scheme: dark)', color: '#10B981' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Miguel Medina - Backend & Microservices Engineer (Python, Rails, Node.js, AWS)",
    template: "%s | Miguel Medina - Backend & Microservices Engineer"
  },
  description: "Backend & Microservices Engineer especializado en Python, Rails, Node.js y AWS. Me gusta trabajar con startups del ámbito financiero y ayudar a escalar sus microservicios con tecnologías modernas.",
  authors: [{ name: "Miguel Angel Medina Martinez" }],
  creator: "Miguel Angel Medina Martinez",
  publisher: "Miguel Angel Medina Martinez",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://miguel-medina.dev'),
  alternates: {
    canonical: '/',
    languages: {
      'es': '/es',
      'en': '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://miguel-medina.dev',
    title: 'Miguel Medina - Backend & Microservices Engineer (Python, Rails, Node.js, AWS)',
    description: 'Backend & Microservices Engineer especializado en Python, Rails, Node.js y AWS. Me gusta trabajar con startups del ámbito financiero y ayudar a escalar sus microservicios.',
    siteName: 'Miguel Medina Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Miguel Medina - Backend Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Miguel Medina - Backend & Microservices Engineer (Python, Rails, Node.js, AWS)',
    description: 'Backend & Microservices Engineer especializado en Python, Rails, Node.js y AWS. Me gusta trabajar con startups del ámbito financiero y ayudar a escalar sus microservicios.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code-here',
  },
      icons: {
        icon: '/icon.svg',
        shortcut: '/icon.svg',
        apple: '/icon.svg',
      },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Miguel Angel Medina Martinez",
    "alternateName": "Miguel Medina",
    "jobTitle": "Backend & Microservices Engineer",
    "description": "Backend & Microservices Engineer especializado en FastAPI, Rails y AWS. Ayudo a compañías a escalar backend y microservicios.",
    "url": "https://miguel-medina.dev",
    "sameAs": [
      "https://www.linkedin.com/in/mmedinam1600/",
      "https://github.com/mmedinam1600"
    ],
    "knowsAbout": [
      "FastAPI",
      "Ruby on Rails", 
      "AWS",
      "Microservices",
      "Python",
      "PostgreSQL",
      "MongoDB",
      "Docker"
    ],
    "hasOccupation": {
      "@type": "Occupation",
      "name": "Backend & Microservices Engineer",
      "description": "Especializado en diseño e implementación de microservicios resilientes y escalables"
    }
  };

  return (
    <>
      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
