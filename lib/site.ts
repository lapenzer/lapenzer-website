import type { Metadata } from "next";

export const origin = "https://lapenzer.com";
export const pilotEmail = "lapenzerparikh@gmail.com";

export const productLinks = [
  { label: "Route Optimization", href: "/route-optimization" },
  { label: "Fleet Routing & Dispatch", href: "/fleet-routing-dispatch" },
  { label: "ETA Forecasting", href: "/eta-forecasting" },
  { label: "API & Integrations", href: "/developers" },
];

export const indexableRoutes = ["/", ...productLinks.map(({ href }) => href), "/developers/research", "/pilots"];

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | LAPENZER`, description, url: path, siteName: "LAPENZER", type: "website" },
  };
}
