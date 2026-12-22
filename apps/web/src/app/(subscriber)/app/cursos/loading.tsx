import { PanelContainer } from "@/components/app/PageHeader";
import {
  CardGridSkeleton,
  PageHeaderSkeleton,
} from "@/components/app/Skeletons";

export default function Loading() {
  return (
    <PanelContainer>
      <PageHeaderSkeleton />
      <CardGridSkeleton cards={6} />
    </PanelContainer>
  );
}
