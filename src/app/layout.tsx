import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import SiteNav from "@/components/site/SiteNav";
import { SITE_URL } from "@/lib/portfolio";
import "./globals.css";
import "./site.css";

const archivo = Archivo({
  subsets: ["latin", "vietnamese"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const title = "Tran Hai Duc (Duckilot) | AI and full-stack engineer";
const description =
  "I build AI products end to end: multimodal retrieval, RAG, model serving, and the web and desktop apps people use them in. Based in Ho Chi Minh City.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#eeede9" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans">
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
