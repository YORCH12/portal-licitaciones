// @boundary: server
import { EmptyState } from "@/components/app/EmptyState";
import { PageHeader, PanelContainer } from "@/components/app/PageHeader";

import { listCoursesWithLessons } from "../mock";
import { CourseGrid } from "./CourseGrid";

export async function CoursesView() {
  const items = await listCoursesWithLessons();

  return (
    <PanelContainer>
      <PageHeader title="Mis cursos" />
      {items.length === 0 ? (
        <EmptyState
          pose="think"
          title="Pronto habrá cursos aquí"
          description="Te avisaremos por correo cuando se publique el primero."
        />
      ) : (
        <CourseGrid items={items} />
      )}
    </PanelContainer>
  );
}
