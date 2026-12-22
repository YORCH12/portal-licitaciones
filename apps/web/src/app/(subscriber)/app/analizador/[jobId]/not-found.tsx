import { AppLink } from "@/components/app/AppLink";
import { EmptyState } from "@/components/app/EmptyState";
import { PanelContainer } from "@/components/app/PageHeader";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PanelContainer>
      <EmptyState
        pose="think"
        title="No encontramos este análisis"
        description="Puede que el enlace esté incompleto. Búscalo en tu lista de análisis."
        action={
          <AppLink href="/app/analizador" exact className={buttonVariants()}>
            Ver tus análisis
          </AppLink>
        }
      />
    </PanelContainer>
  );
}
