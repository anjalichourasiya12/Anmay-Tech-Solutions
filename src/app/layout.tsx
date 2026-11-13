import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.anmaytech.com"),
  title: {
    default: "TechSpiderHunter",
    template: "%s | TechSpiderHunter",
  },
  description: "TechSpiderHunter builds websites, mobile apps, custom software, AI automation, CRM platforms, cloud solutions, and digital growth systems.",
  keywords: [
    "Software Development Company",
    "AI Automation",
    "Web Development",
    "Mobile App Development",
    "Cloud Solutions",
  ],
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
