// @boundary: server
import { EmptyState } from "@/components/app/EmptyState";
import { PageHeader, PanelContainer } from "@/components/app/PageHeader";
import { getMyProgress } from "@/features/video/mock";

import { listPublishedCourses, listPublishedLessons } from "../mock";
import { CourseCard } from "./CourseCard";

export async function CoursesView() {
  const [courses, progress] = await Promise.all([
    listPublishedCourses(),
    getMyProgress(),
  ]);
  const items = await Promise.all(
    courses.map(async (course) => {
      const lessons = await listPublishedLessons(course.id);
      const done = lessons.filter((l) =>
        progress.completedLessonIds.includes(l.id),
      ).length;
      return { course, done };
    }),
  );

  return (
    <PanelContainer>
      <PageHeader
        title="Mis cursos"
        description="Clases grabadas con su material de apoyo."
      />
      {items.length === 0 ? (
        <EmptyState
          pose="think"
          title="Pronto habrá cursos aquí"
          description="Te avisaremos por correo cuando se publique el primero."
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ course, done }) => (
            <li key={course.id}>
              <CourseCard course={course} done={done} showDuration />
            </li>
          ))}
        </ul>
      )}
    </PanelContainer>
  );
}
