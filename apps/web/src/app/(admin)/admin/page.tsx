import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { OverviewView } from "@/features/admin/components/OverviewView";

export const metadata: Metadata = {
  title: `Resumen | ${brand.name}`,
  description: "Métricas del portal.",
};

export default function Page() {
  return <OverviewView />;
}
