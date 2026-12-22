import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { UsersView } from "@/features/admin/components/UsersView";

export const metadata: Metadata = {
  title: `Usuarios | ${brand.name}`,
  description: "Gestión de usuarios.",
};

export default function Page() {
  return <UsersView />;
}
