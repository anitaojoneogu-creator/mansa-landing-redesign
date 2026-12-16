import type { Metadata, Viewport } from "next";
import { Noto_Sans_Arabic, Noto_Sans_Ethiopic, Sora } from "next/font/google";
import "./globals.css";

/* Self-hosted by next/font with a size-adjusted fallback, so swapping fonts causes no layout shift. */
const sora = Sora({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  variable: "--font-sora",
  display: "swap",
});

/* Only used for language names; unicode-range keeps them off the network unless needed. */
const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "500"],
  variable: "--font-ethiopic",
  display: "swap",
  preload: false,
});

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

const description =
  "Chat, agents, translation, transcription and speech in 74+ African languages and accents. Mansa is the AI built for Africa, by African Languages Lab.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mymansa.ai"),
  title: "Mansa | The AI built for Africa",
  description,
  applicationName: "Mansa",
  authors: [{ name: "African Languages Lab", url: "https://africanlanguageslab.com" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://mymansa.ai",
    siteName: "Mansa",
    title: "Mansa | The AI built for Africa",
    description,
    locale: "en_US",
    images: [{ url: "/opengraph-image.png", width: 1536, height: 1024, alt: "Mansa by African Languages Lab" }],
  },
  twitter: { card: "summary_large_image", title: "Mansa | The AI built for Africa", description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f1e7" },
    { media: "(prefers-color-scheme: dark)", color: "#14100c" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${ethiopic.variable} ${arabic.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
