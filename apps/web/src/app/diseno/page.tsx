import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { DisenoView } from "@/features/platform/components/diseno/DisenoView";

export const metadata: Metadata = {
  title: `Guía de diseño | ${brand.name}`,
  description: "Muestra de colores, componentes y tono del portal.",
  robots: { index: false, follow: false },
};

export default function DisenoPage() {
  return <DisenoView />;
}
