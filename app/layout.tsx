import type { Metadata } from "next";
import "./globals.css";
import "./editorial.css";
import "./corporate-instrument.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
export const metadata: Metadata = { metadataBase: new URL("https://lapenzer.com"), title: { default: "LAPENZER | Custom Software & Predictive Intelligence", template: "%s | LAPENZER" }, description: "Canadian applied mathematics and custom software development. Explore predictive intelligence, research partnerships and technology commercialization.", openGraph: { title: "LAPENZER", description: "Explore applied research, predictive software and opportunities for custom development and collaboration.", url: "https://lapenzer.com", siteName: "LAPENZER", type: "website" }, twitter: { card: "summary_large_image", title: "LAPENZER", description: "Mathematical software, network models, simulation research and AI interoperability systems." } };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></body></html>; }
