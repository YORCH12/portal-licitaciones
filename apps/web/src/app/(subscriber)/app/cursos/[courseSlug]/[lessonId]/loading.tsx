import { PanelContainer } from "@/components/app/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <PanelContainer>
      <div className="grid gap-4 lg:grid-cols-[1fr_20rem]" aria-busy="true">
        <Skeleton className="aspect-video w-full" />
        <Skeleton className="h-64" />
      </div>
    </PanelContainer>
  );
}
