import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { DashboardView } from "@/features/platform/components/DashboardView";

export const metadata: Metadata = {
  title: `Inicio | ${brand.name}`,
  description: "Tu panel de suscriptor.",
};

export default function SubscriberHomePage() {
  return <DashboardView />;
}
