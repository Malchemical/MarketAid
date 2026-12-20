import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif } from "next/font/google";
import { brand } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-display",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const description =
  "Branding, websites, paid ads, social content and SEO from one team. Full-service marketing for local and growing businesses. Start with a free marketing audit.";

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: `${brand.name} — Full-service marketing agency`,
  description,
  openGraph: { title: brand.name, description, type: "website", locale: "en_US", images: ["/work/blackrose-desktop.png"] },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: brand.name,
  url: brand.url,
  email: brand.email,
  description,
  areaServed: brand.city,
  knowsAbout: ["Branding", "Web design", "Google Ads", "Meta Ads", "Social media marketing", "SEO"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
