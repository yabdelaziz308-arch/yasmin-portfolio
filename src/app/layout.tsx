import type { Metadata } from "next";
import { Bricolage_Grotesque, Dancing_Script, Onest } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticlesBackground from "@/components/ParticlesBackground";
import { site, siteUrl } from "@/data/site";
import "./globals.css";

const onest = Onest({ subsets: ["latin"], variable: "--font-body" });
// opsz axis: large headings get Bricolage's narrower, sharper display cut automatically
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-display" });
const dancing = Dancing_Script({ subsets: ["latin"], weight: ["700"], variable: "--font-dancing" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  // Social link previews (the image comes from app/opengraph-image.tsx)
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${onest.variable} ${bricolage.variable} ${dancing.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <ParticlesBackground />
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 sm:px-6 sm:pt-12">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
