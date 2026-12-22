// @boundary: client (motivo: not-found no recibe params; usa useParams)
"use client";

import { useParams } from "next/navigation";

import { AppLink } from "@/components/app/AppLink";
import { EmptyState } from "@/components/app/EmptyState";
import { PanelContainer } from "@/components/app/PageHeader";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  const { courseSlug } = useParams<{ courseSlug: string }>();

  return (
    <PanelContainer>
      <EmptyState
        title="Esta lección no existe"
        description="Puede que se haya movido. Vuelve al curso para ver las lecciones disponibles."
        action={
          <AppLink
            href={`/app/cursos/${courseSlug}`}
            exact
            className={buttonVariants()}
          >
            Ver curso
          </AppLink>
        }
      />
    </PanelContainer>
  );
}
