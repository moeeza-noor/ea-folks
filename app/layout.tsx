import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Providers } from "@/components/ui/Providers";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/footer/Footer";
import { JsonLd, organizationLd } from "@/lib/jsonld";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "EA-Folks — Enterprise Architecture Consulting & Advisory | Pakistan",
    template: "%s | EA-Folks",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Enterprise Architecture Consulting Pakistan",
    "Enterprise Architecture Advisory",
    "Enterprise Architecture Services",
    "Enterprise Architecture Practice",
    "IT Transformation Advisory",
    "Enterprise Architecture for Banking",
    "Telecom Enterprise Architecture",
    "Enterprise Architecture for CSPs",
    "TOGAF consulting Pakistan",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
    title: "EA-Folks — Aligning Business Vision with Enterprise Technology",
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: "EA-Folks — Enterprise Architecture Consulting", description: site.description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#050c17",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={organizationLd} />
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
