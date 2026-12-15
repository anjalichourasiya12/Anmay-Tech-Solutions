import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.techspiderhunter.com";
const siteTitle = "TechSpiderHunter | Custom Software, Mobile Apps, AI & Cloud Solutions";
const siteDescription =
  "TechSpiderHunter builds custom websites, Android & iOS mobile apps, enterprise software, AI automation, CRM platforms, cloud solutions, and digital growth systems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | TechSpiderHunter",
  },
  description: siteDescription,
  keywords: [
    "TechSpiderHunter",
    "Anmay Tech Solutions",
    "Software Development Company",
    "Custom Software Development",
    "AI Automation Solutions",
    "Web Development Company",
    "Mobile App Development",
    "Flutter App Development",
    "CRM Software Development",
    "Cloud Solutions & DevOps",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "TechSpiderHunter",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/techspiderhunter-logo.png",
        width: 960,
        height: 515,
        alt: "TechSpiderHunter - Software, AI & Cloud Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/techspiderhunter-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TechSpiderHunter",
  url: siteUrl,
  logo: `${siteUrl}/techspiderhunter-logo.png`,
  email: "techmayank75@gmail.com",
  telephone: "+91-83055-46538",
  description: siteDescription,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-83055-46538",
    contactType: "sales",
    email: "techmayank75@gmail.com",
    availableLanguage: ["English", "Hindi"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-PRFM45G2";

  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <GoogleTagManager gtmId={gtmId} />
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          type="application/ld+json"
        />
        {children}
      </body>
    </html>
  );
}
