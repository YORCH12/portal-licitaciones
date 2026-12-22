import { PanelContainer } from "@/components/app/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <PanelContainer>
      <div className="grid gap-6" aria-busy="true">
        <Skeleton className="h-48" />
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <Skeleton className="h-56" />
          <Skeleton className="h-56" />
        </div>
        <Skeleton className="h-40" />
      </div>
    </PanelContainer>
  );
}
