import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Anmay Tech Solutions",
    template: "%s | Anmay Tech Solutions",
  },
  description: "A modern Next.js application for Anmay Tech Solutions.",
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
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
