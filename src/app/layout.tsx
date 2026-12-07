import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

import { defaultSiteContent } from "@/content/defaults";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultSiteContent.seo.title,
    template: `%s · ${defaultSiteContent.brand.name}`,
  },
  description: defaultSiteContent.seo.description,
  applicationName: defaultSiteContent.brand.name,
  keywords: [
    "divorce paperwork",
    "uncontested divorce",
    "immigration forms",
    "green card application",
    "bankruptcy paperwork",
    "chapter 7",
    "chapter 13",
    "legal document preparation",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: defaultSiteContent.brand.name,
    title: defaultSiteContent.seo.title,
    description: defaultSiteContent.seo.description,
    images: [{ url: defaultSiteContent.seo.ogImage, width: 1200, height: 630, alt: defaultSiteContent.brand.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultSiteContent.seo.title,
    description: defaultSiteContent.seo.description,
    images: [defaultSiteContent.seo.ogImage],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster theme="light" position="top-center" />
      </body>
    </html>
  );
}
