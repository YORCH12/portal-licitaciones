// @boundary: server
import { CaretLeft } from "@phosphor-icons/react/dist/ssr";

import { AppLink } from "@/components/app/AppLink";
import { EmptyState } from "@/components/app/EmptyState";
import { PanelContainer } from "@/components/app/PageHeader";
import { ResourceList } from "@/components/app/ResourceList";
import { DemoNotice } from "@/features/platform/components/DemoNotice";
import { DemoWeeklyGoal } from "@/features/platform/components/DemoWeeklyGoal";
import { listResources } from "@/features/resources/mock";
import type { Course } from "@/types/domain";

import { listPublishedLessons } from "../mock";
import { CourseOverview } from "./CourseOverview";
import { CourseRoute } from "./CourseRoute";

const sectionTitle = "text-[1.375rem] leading-tight font-bold";

export async function CourseView({ course }: { course: Course }) {
  const [lessons, resources] = await Promise.all([
    listPublishedLessons(course.id),
    listResources({ courseId: course.id }),
  ]);

  return (
    <PanelContainer>
      <DemoNotice />
      <div className="grid gap-3">
        <AppLink
          href="/app/cursos"
          exact
          className="text-link inline-flex min-h-11 items-center gap-1 justify-self-start font-semibold underline-offset-4 hover:underline"
        >
          <CaretLeft weight="bold" aria-hidden /> Mis cursos
        </AppLink>
        <CourseOverview course={course} lessons={lessons} />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="grid content-start gap-8">
          <section aria-labelledby="lessons" className="grid gap-3">
            <h2 id="lessons" className={sectionTitle}>
              Lecciones
            </h2>
            {lessons.length === 0 ? (
              <EmptyState
                pose="think"
                title="Curso en preparación"
                description="Aún no tiene lecciones publicadas."
              />
            ) : (
              <CourseRoute course={course} lessons={lessons} />
            )}
          </section>
          {resources.length > 0 && (
            <section aria-labelledby="res" className="grid gap-3">
              <h2 id="res" className={sectionTitle}>
                Material del curso
              </h2>
              <ResourceList items={resources} showDate={false} />
            </section>
          )}
        </div>
        <section aria-labelledby="week" className="grid content-start gap-3">
          <h2 id="week" className={sectionTitle}>
            Tu semana
          </h2>
          <DemoWeeklyGoal />
        </section>
      </div>
    </PanelContainer>
  );
}
