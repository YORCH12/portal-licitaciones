import { AppLink } from "@/components/app/AppLink";
import { EmptyState } from "@/components/app/EmptyState";
import { PanelContainer } from "@/components/app/PageHeader";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PanelContainer>
      <EmptyState
        title="Este curso no existe"
        description="Puede que se haya eliminado. Vuelve a la lista de cursos."
        action={
          <AppLink href="/admin/cursos" exact className={buttonVariants()}>
            Ver cursos
          </AppLink>
        }
      />
    </PanelContainer>
  );
}
