import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { CoursesView } from "@/features/catalog/components/CoursesView";

export const metadata: Metadata = {
  title: `Cursos | ${brand.name}`,
  description: "Todos los cursos disponibles.",
};

export default function CoursesPage() {
  return <CoursesView />;
}
