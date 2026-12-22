import type { Metadata } from "next";

import { AppLink } from "@/components/app/AppLink";
import { PageHeader, PanelContainer } from "@/components/app/PageHeader";
import { brand } from "@/config/brand";
import { NewCourseForm } from "@/features/admin/components/NewCourseForm";

export const metadata: Metadata = {
  title: `Nuevo curso | ${brand.name}`,
  description: "Crea un curso.",
};

export default function Page() {
  return (
    <PanelContainer>
      <AppLink
        href="/admin/cursos"
        exact
        className="text-muted-foreground hover:text-foreground justify-self-start text-sm"
      >
        Volver a cursos
      </AppLink>
      <PageHeader
        title="Nuevo curso"
        description="Se guarda como borrador. Los suscriptores no lo ven hasta que lo publiques."
      />
      <NewCourseForm />
    </PanelContainer>
  );
}
