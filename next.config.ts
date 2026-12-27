import type { NextConfig } from "next";

const staticPreview = process.env.LAPENZER_STATIC_PREVIEW === "1";

const movedRoutes = [
  ["/solutions", "/route-optimization"],
  ["/technology", "/route-optimization"],
  ["/technology/route-prediction", "/developers/research"],
  ["/technology/route-prediction/simulator", "/laboratory/rpa"],
  ["/capabilities/predictive-systems", "/developers/research"],
  ["/laboratory", "/developers/research"],
  ["/models", "/developers/research"],
  ["/models/uzuske", "/developers/research#local-evaluation"],
  ["/models/local", "/developers/research#local-evaluation"],
  ["/research/route-framework", "/developers/research"],
  ["/research/papers/route-framework.tex", "/downloads/route-framework.tex"],
  ["/developers/docs", "/developers"],
  ["/developers/api", "/developers"],
  ["/developers/local", "/developers/research#local-evaluation"],
  ["/developers/examples", "/route-optimization#planning-example"],
  ["/contact", "/pilots#pilot-enquiry"],
  ["/contact/sales", "/pilots#pilot-enquiry"],
];

const nextConfig: NextConfig = {
  output: staticPreview ? "export" : "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: staticPreview },
  ...(!staticPreview && {
    redirects: async () => movedRoutes.map(([source, destination]) => ({ source, destination, permanent: true })),
  }),
};

export default nextConfig;
