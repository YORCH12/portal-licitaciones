import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { LibraryView } from "@/features/resources/components/LibraryView";

export const metadata: Metadata = {
  title: `Biblioteca | ${brand.name}`,
  description: "Formatos, guías y bases de ejemplo.",
};

export default function LibraryPage() {
  return <LibraryView />;
}
