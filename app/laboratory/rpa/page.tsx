import type { Metadata } from "next";
import { RPADashboard } from "@/components/RPADashboard";

export const metadata: Metadata = {
  title: "RPA Synthetic Simulation Lab",
  description: "Explore synthetic route prediction and compare model forecasts against simulated outcomes.",
  alternates: { canonical: "/laboratory/rpa" },
  robots: { index: false, follow: true },
};

export default function RpaDashboardPage() {
  return <RPADashboard />;
}
