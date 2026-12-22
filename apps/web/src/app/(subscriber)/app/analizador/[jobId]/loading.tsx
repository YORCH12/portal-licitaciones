import { PanelContainer } from "@/components/app/PageHeader";
import { ListSkeleton, PageHeaderSkeleton } from "@/components/app/Skeletons";

export default function Loading() {
  return (
    <PanelContainer>
      <PageHeaderSkeleton />
      <ListSkeleton rows={3} />
    </PanelContainer>
  );
}
