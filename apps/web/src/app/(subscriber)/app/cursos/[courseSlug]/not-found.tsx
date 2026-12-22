import { AppLink } from "@/components/app/AppLink";
import { EmptyState } from "@/components/app/EmptyState";
import { PanelContainer } from "@/components/app/PageHeader";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PanelContainer>
      <EmptyState
        title="Este curso no existe"
        description="Puede que el enlace sea antiguo. Revisa la lista de cursos disponibles."
        action={
          <AppLink href="/app/cursos" exact className={buttonVariants()}>
            Ver cursos
          </AppLink>
        }
      />
    </PanelContainer>
  );
}
