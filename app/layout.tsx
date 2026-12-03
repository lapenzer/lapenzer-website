import type { Metadata } from "next";
import "./globals.css";
import "./editorial.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
export const metadata: Metadata = { metadataBase: new URL("https://lapenzer.com"), title: { default: "LAPENZER | Mathematical Software Products & Predictive Intelligence", template: "%s | LAPENZER" }, description: "Research-led mathematical software products, customer-specific applications, GeoMatch geographic intelligence and route prediction.", openGraph: { title: "LAPENZER", description: "Explore LAPENZER products, customer applications, route prediction and mathematical research.", url: "https://lapenzer.com", siteName: "LAPENZER", type: "website" }, twitter: { card: "summary_large_image", title: "LAPENZER", description: "Product-led mathematical software, predictive intelligence and customer-specific applications." } };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></body></html>; }
