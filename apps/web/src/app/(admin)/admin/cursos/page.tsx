import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { CoursesAdminView } from "@/features/admin/components/CoursesAdminView";

export const metadata: Metadata = {
  title: `Cursos | ${brand.name}`,
  description: "Gestión de cursos.",
};

export default function Page() {
  return <CoursesAdminView />;
}
