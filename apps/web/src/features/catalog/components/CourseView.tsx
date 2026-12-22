// @boundary: server
import {
  CheckCircle,
  Circle,
  ListBullets,
} from "@phosphor-icons/react/dist/ssr";

import { AppImage } from "@/components/app/AppImage";
import { AppLink } from "@/components/app/AppLink";
import { EmptyState } from "@/components/app/EmptyState";
import { PanelContainer } from "@/components/app/PageHeader";
import { ResourceList } from "@/components/app/ResourceList";
import { listResources } from "@/features/resources/mock";
import { getMyProgress } from "@/features/video/mock";
import { formatDuration } from "@/lib/format";
import type { Course } from "@/types/domain";

import { listPublishedLessons } from "../mock";

export async function CourseView({ course }: { course: Course }) {
  const [lessons, progress, resources] = await Promise.all([
    listPublishedLessons(course.id),
    getMyProgress(),
    listResources({ courseId: course.id }),
  ]);

  return (
    <PanelContainer>
      <AppLink
        href="/app/cursos"
        exact
        className="text-muted-foreground hover:text-foreground text-sm"
      >
        Volver a cursos
      </AppLink>
      <div className="grid gap-8">
        <header className="grid gap-6 md:grid-cols-[1fr_20rem] md:items-center">
          <div className="grid gap-2">
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {course.title}
            </h1>
            <p className="text-muted-foreground max-w-[60ch]">
              {course.summary}
            </p>
            <p className="text-muted-foreground text-sm">
              {course.lessonCount} lecciones ·{" "}
              {formatDuration(course.totalMinutes)}
            </p>
          </div>
          <AppImage
            src={course.coverUrl}
            alt=""
            width={640}
            height={360}
            className="aspect-video w-full rounded-lg object-cover"
          />
        </header>

        <section aria-labelledby="lessons" className="grid gap-3">
          <h2 id="lessons" className="text-lg font-semibold">
            Lecciones
          </h2>
          {lessons.length === 0 ? (
            <EmptyState
              icon={<ListBullets size={28} aria-hidden />}
              title="Las lecciones se publican pronto"
              description="El instructor está preparando este curso. Vuelve en unos días."
            />
          ) : (
            <ol className="divide-border border-border bg-card divide-y rounded-lg border">
              {lessons.map((l) => (
                <li key={l.id}>
                  <AppLink
                    href={`/app/cursos/${course.slug}/${l.id}`}
                    className="hover:bg-muted/50 grid min-h-14 grid-cols-[auto_1fr_auto] items-center gap-3 p-4"
                  >
                    {progress.completedLessonIds.includes(l.id) ? (
                      <CheckCircle
                        size={20}
                        weight="fill"
                        className="text-success"
                        aria-label="Vista"
                      />
                    ) : (
                      <Circle
                        size={20}
                        className="text-muted-foreground"
                        aria-label="Pendiente"
                      />
                    )}
                    <span className="font-medium">
                      {l.order}. {l.title}
                    </span>
                    <span className="text-muted-foreground text-sm tabular-nums">
                      {l.durationMin} min
                    </span>
                  </AppLink>
                </li>
              ))}
            </ol>
          )}
        </section>

        {resources.length > 0 && (
          <section aria-labelledby="res" className="grid gap-3">
            <h2 id="res" className="text-lg font-semibold">
              Material del curso
            </h2>
            <ResourceList items={resources} showDate={false} />
          </section>
        )}
      </div>
    </PanelContainer>
  );
}
