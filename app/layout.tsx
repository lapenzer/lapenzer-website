import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { origin } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "Route Optimization for Fleets | LAPENZER RPA", template: "%s | LAPENZER RPA" },
  description: "Multi-stop route planning, delivery-window risk forecasts and dispatch evaluation for freight carriers, delivery fleets and transportation software teams.",
  openGraph: { siteName: "LAPENZER RPA", type: "website" },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
