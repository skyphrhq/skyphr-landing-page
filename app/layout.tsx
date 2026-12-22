import CookieConsentManager from "@/app/components/cookieConsentManager";
import JsonLd from "@/app/components/JsonLd";
import NavBarComponent from "@/app/components/navbar/navBar";
import FooterScreen from "@/app/screens/common/footerScreen";
import "@/app/styles/globals.css";
import { CHRISTMAS_PRE_PAINT_SCRIPT, SITE_BASE_URL } from "@/app/utils/constants/common.constant";
import { createPageMetadata } from "@/app/utils/seo/metadata";
import { generateOrganizationSchema, generateWebsiteSchema } from "@/app/utils/seo/schema";
import type { Metadata } from "next";
import { Instrument_Sans, Inter, Playfair_Display } from "next/font/google";
import SmoothScrollProvider from "./components/smoothScrollProvider";
import WebMcpProvider from "./components/webMcpProvider";
import { RootLayoutInterface } from "./utils/interface/common.interface";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "700"],
  // Upright only on purpose: italic text uses the browser's synthesized slant (see px/-mx overhang fix on italic spans)
  style: ["normal"],
  display: "swap",
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Skyphr | AI Development, SaaS Development & UI/UX Design Company",
    description:
      "Skyphr helps startups and businesses build AI-powered products, scalable SaaS platforms, and intuitive UI/UX designs. Partner with us to turn your idea into a market-ready solution.",
    path: "/",
  }),
  metadataBase: new URL(SITE_BASE_URL),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: RootLayoutInterface) {
  return (
    <html
      lang="en-US"
      dir="ltr"
      suppressHydrationWarning
      className={`${playfairDisplay.variable} ${inter.variable} ${instrumentSans.variable} antialiased`}>
      <head>
        {/* Turns the Christmas theme on before first paint, only during CHRISTMAS_SEASON */}
        <script dangerouslySetInnerHTML={{ __html: CHRISTMAS_PRE_PAINT_SCRIPT }} />
      </head>
      <body className="w-full">
        <JsonLd data={[generateOrganizationSchema(), generateWebsiteSchema()]} />

        <WebMcpProvider />

        <SmoothScrollProvider>
          <NavBarComponent />
          {children}
          <footer className="w-full overflow-hidden">
            <FooterScreen />
          </footer>
        </SmoothScrollProvider>

        {/* Loads GTM (GA4, Microsoft Clarity) only after the visitor consents (DPDP Act 2023) */}
        <CookieConsentManager />
      </body>
    </html>
  );
}
