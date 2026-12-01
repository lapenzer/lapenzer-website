import type { Metadata } from "next";
import { RPADashboardClient } from "@/components/RPADashboardClient";

export const metadata: Metadata = {
  title: "RPA Simulation Laboratory",
  description: "Run the LAPENZER mathematical route-prediction engine on a synthetic graph. Inspect trained model predictions, uncertainty and observed outcomes."
};

export default function RpaDashboardPage() { return <RPADashboardClient />; }
