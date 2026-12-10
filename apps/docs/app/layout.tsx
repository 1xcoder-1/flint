import type { Metadata, Viewport } from "next";
import { Cal_Sans, Caveat, Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

/* Body, UI and secondary text: Geist, the face layro.dev sets its interface in. */
const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

/* Code, terminals and labels: Geist Mono, the same pairing layro.dev uses. */
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

/* Display: Cal Sans (SIL OFL 1.1). One weight, 400, drawn for headline sizes. */
const display = Cal_Sans({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-cal",
  display: "swap",
});

/* Handwriting: Caveat (SIL OFL 1.1). Reserved for the FAQ questions, which are
   set as if someone scribbled them onto the torn paper. */
const hand = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const DESCRIPTION =
  "Forty-two ready-made, dependency-free Canvas2D grain and dissolve effects for React. Reduced-motion aware and SSR friendly.";

export const metadata: Metadata = {
  title: {
    default: "Flint | React Grain & Dissolve Effects",
    template: "%s | Flint",
  },
  description: DESCRIPTION,
  keywords: [
    "React dissolve animation",
    "grain effects React",
    "Canvas2D particle effects",
    "UI transition React",
    "useFlint hook",
    "dependency-free React animations",
  ],
  applicationName: "@flintt/react-flint",
  authors: [{ name: "Flint", url: "https://github.com/1xcoder-1/flint" }],
  creator: "Flint",
  openGraph: {
    title: "Flint | React Grain & Dissolve Effects",
    description: DESCRIPTION,
    type: "website",
    siteName: "Flint",
    locale: "en_US",
    url: "https://github.com/1xcoder-1/flint",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flint | React Grain & Dissolve Effects",
    description: DESCRIPTION,
    creator: "@1xcoder",
  },
  category: "developer tools",
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "@flintt/react-flint",
  description: DESCRIPTION,
  codeRepository: "https://github.com/1xcoder-1/flint",
  programmingLanguage: "TypeScript",
  runtimePlatform: "React",
  license: "https://github.com/1xcoder-1/flint/blob/main/LICENSE",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable} ${display.variable} ${hand.variable}`}
    >
      <body>
        <div className="sheet-page">
          <div className="sheet">
            <Header />
            <main>{children}</main>
            <Footer />
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
