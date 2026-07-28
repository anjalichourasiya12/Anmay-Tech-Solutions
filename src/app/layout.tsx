import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.anmaytech.com"),
  title: {
    default: "Anmay Tech Solutions",
    template: "%s | Anmay Tech Solutions",
  },
  description: "Anmay Tech Solutions builds websites, mobile apps, custom software, AI automation, CRM platforms, cloud solutions, and digital growth systems.",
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
