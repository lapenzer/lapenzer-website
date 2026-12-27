import type { Metadata } from "next";
import { RPALabV4 } from "@/components/RPALabV4";

export const metadata: Metadata = {
  title: "RPA Route Prediction Research Lab",
  description: "Inspect candidate route rankings, arrival estimates, and uncertainty in the LAPENZER RPA research workspace.",
  alternates: { canonical: "/rpa" },
  robots: { index: false, follow: true },
};

export default function RpaPage() {
  return <RPALabV4 />;
}
