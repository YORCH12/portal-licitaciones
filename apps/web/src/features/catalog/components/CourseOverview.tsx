// @boundary: client (motivo: avance simulado en el navegador)
"use client";

import { Play } from "@phosphor-icons/react/dist/ssr";

import { AppImage } from "@/components/app/AppImage";
import { AppLink } from "@/components/app/AppLink";
import { Mascot } from "@/components/app/Mascot";
import { TapeProgress } from "@/components/app/TapeProgress";
import { buttonVariants } from "@/components/ui/button";
import { useDemoProgress } from "@/features/platform/demo-progress";
import { formatDuration } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Course, Lesson } from "@/types/domain";

import { countDone, nextLesson } from "../next-lesson";

// Encabezado del curso: cuánto llevas y qué sigue, o el cierre al terminar.
export function CourseOverview({
  course,
  lessons,
}: {
  course: Course;
  lessons: Lesson[];
}) {
  const { completedLessonIds: seen } = useDemoProgress();
  const done = countDone(lessons, seen);
  const next = nextLesson(lessons, seen);
  const minutes = lessons.reduce((sum, l) => sum + l.durationMin, 0);

  return (
    <header className="grid gap-6 md:grid-cols-[minmax(0,1fr)_21rem] md:items-center md:gap-8">
      <div className="grid gap-5">
        <div className="grid gap-2">
          <h1 className="text-[1.75rem] leading-tight font-bold md:text-4xl">
            {course.title}
          </h1>
          <p className="text-muted-foreground max-w-[62ch]">{course.summary}</p>
        </div>
        {lessons.length > 0 && (
          <TapeProgress
            label={`${formatDuration(minutes)} de clase`}
            done={done}
            total={lessons.length}
          />
        )}
        {next ? (
          <AppLink
            href={`/app/cursos/${course.slug}/${next.id}`}
            className={cn(buttonVariants(), "sm:justify-self-start")}
          >
            <Play weight="fill" aria-hidden />
            {done > 0 ? "Retomar" : "Empezar"} lección {next.order}
          </AppLink>
        ) : lessons.length > 0 ? (
          <div className="bg-card animate-in fade-in-0 slide-in-from-bottom-2 ease-exit flex flex-wrap items-center gap-5 rounded-xl border p-5 duration-500">
            <Mascot pose="cheer" size="sm" framed />
            <div className="grid gap-3">
              <h2 className="text-[1.375rem] leading-tight font-bold">
                Curso terminado
              </h2>
              <AppLink href="/app/cursos" exact className={buttonVariants()}>
                Elegir otro curso
              </AppLink>
            </div>
          </div>
        ) : null}
      </div>
      <AppImage
        src={course.coverUrl}
        alt=""
        width={640}
        height={360}
        priority
        className="aspect-video w-full rounded-xl object-cover max-md:hidden"
      />
    </header>
  );
}
