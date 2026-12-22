import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { ResourcesAdminView } from "@/features/admin/components/ResourcesAdminView";

export const metadata: Metadata = {
  title: `Recursos | ${brand.name}`,
  description: "Gestión de recursos.",
};

export default function Page() {
  return <ResourcesAdminView />;
}
