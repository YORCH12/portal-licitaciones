import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { AnalyzerView } from "@/features/ai/components/AnalyzerView";

export const metadata: Metadata = {
  title: `Analizador de bases | ${brand.name}`,
  description: "Analiza tus bases con IA.",
};

export default function AnalyzerPage() {
  return <AnalyzerView />;
}
