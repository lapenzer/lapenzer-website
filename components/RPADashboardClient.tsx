"use client";
import dynamic from "next/dynamic";

const Dashboard = dynamic(() => import("./RPADashboard").then(module => module.RPADashboard), {
  ssr: false,
  loading: () => <section className="shell page-hero" aria-busy="true"><p className="eyebrow">Laboratory / RPA intelligence</p><h1 className="display-small">Route Prediction Laboratory</h1><p role="status">Loading the interactive synthetic graph workspace…</p></section>,
});

export function RPADashboardClient() {
  return <Dashboard />;
}
