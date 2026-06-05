import type { Metadata } from "next";
import { Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://malamafoundation.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mālama Foundation | Education, Training, and Research for a Decentralized Climate Future",
    template: "%s | Mālama Foundation",
  },
  description:
    "Mālama Foundation is a 501(c)(3) nonprofit advancing education, workforce training, and open research for carbon sequestration and ecological resilience through decentralized climate networks.",
  keywords: [
    "climate nonprofit", "carbon sequestration", "open MRV", "decentralized climate",
    "workforce training", "ecological resilience", "biochar", "agroecology",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Mālama Foundation",
    title: "Mālama Foundation | A Decentralized Climate Future",
    description:
      "We invest in people, systems, and knowledge to make credible climate solutions scale without losing local accountability.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mālama Foundation",
    description: "Education, training, and open research for carbon sequestration and ecological resilience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${interTight.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-base text-cream font-sans">
        {children}
      </body>
    </html>
  );
}
