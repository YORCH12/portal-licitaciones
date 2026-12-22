// @boundary: client (motivo: eventos)
"use client";

import { Button } from "@/components/ui/button";

import { ErrorState } from "./ErrorState";
import { PanelContainer } from "./PageHeader";

// Contenido común de los `error.tsx` de cada ruta.
export function RouteError({
  title,
  reset,
}: {
  title: string;
  reset: () => void;
}) {
  return (
    <PanelContainer>
      <ErrorState
        title={title}
        description="Revisa tu conexión y vuelve a intentarlo."
        action={<Button onClick={reset}>Reintentar</Button>}
      />
    </PanelContainer>
  );
}
