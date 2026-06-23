import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { translations } from "@/i18n/translations";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Neue Haas Grotesk isn't freely available — we load it via the same
// onlinefonts CDN the source design used, exposed through --font-display.
// If the CDN fails, we fall back gracefully to Inter.
const displayFont = {
  variable: "--font-display",
};

export const metadata: Metadata = {
  title: translations.de.metaTitle,
  description: translations.de.metaDescription,
  keywords: [
    "Samos",
    "griechisches Restaurant",
    "Mezze",
    "Souvlaki",
    "Lavraki",
    "griechische Weine",
    "Tisch reservieren",
    "St. Georgen",
  ],
  authors: [{ name: "Samos Restaurant" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Samos | Griechisches Restaurant",
    description:
      "Griechische Insel-Taverne in St. Georgen. Mezze, Fisch vom Grill, Inselweine und Abende wie an der Ägäis.",
    siteName: "Samos",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        {/* Neue Haas Grotesk Display Pro 55 Roman (display headings) */}
        <link
          rel="stylesheet"
          href="https://db.onlinewebfonts.com/c/dec0d9b4e22ca588dc20e1e2e09a59b5?family=Neue+Haas+Grotesk+Display+Pro+55+Roman"
        />
        {/* Neue Haas Grotesk Text Pro (body fallback) */}
        <link
          rel="stylesheet"
          href="https://db.onlinewebfonts.com/c/6e47ef470dd19698c911332a9b4d1cf4?family=Neue+Haas+Grotesk+Text+Pro"
        />
      </head>
      <body
        className={`${inter.variable} ${displayFont.variable} antialiased`}
        style={{
          fontFamily:
            "'Neue Haas Grotesk Display Pro 55 Roman', 'Neue Haas Grotesk Text Pro', var(--font-inter), system-ui, sans-serif",
        }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
