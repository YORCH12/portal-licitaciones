// @boundary: server
import { Check, Play } from "@phosphor-icons/react/dist/ssr";

import { AppLink } from "@/components/app/AppLink";
import { cn } from "@/lib/utils";
import type { Lesson } from "@/types/domain";

import { nextLesson } from "../next-lesson";

const nodeStyles = {
  done: "border-success bg-success text-success-foreground",
  next: "border-primary-edge bg-primary text-primary-foreground",
  todo: "border-input bg-card",
} as const;

// Ruta del curso: temario unido por una línea de plano, continua en lo visto y
// punteada en lo que falta. Todas las lecciones se pueden abrir.
export function LessonRoute({
  courseSlug,
  lessons,
  completedIds,
}: {
  courseSlug: string;
  lessons: Lesson[];
  completedIds: string[];
}) {
  const nextId = nextLesson(lessons, completedIds)?.id;
  return (
    <ol
      aria-label="Lecciones del curso"
      className="bg-card divide-y overflow-hidden rounded-xl border"
    >
      {lessons.map((lesson) => {
        const state = completedIds.includes(lesson.id)
          ? "done"
          : lesson.id === nextId
            ? "next"
            : "todo";
        return (
          <li
            key={lesson.id}
            className={cn(
              // Une el centro de cada marca con el de la siguiente.
              "relative not-last:after:pointer-events-none not-last:after:absolute not-last:after:top-1/2 not-last:after:left-[calc(2.125rem-1px)] not-last:after:h-full not-last:after:border-l-2",
              state === "done"
                ? "after:border-success"
                : "after:border-input after:border-dashed",
            )}
          >
            <AppLink
              href={`/app/cursos/${courseSlug}/${lesson.id}`}
              className="hover:bg-muted aria-[current=page]:bg-muted grid min-h-14 grid-cols-[1.75rem_1fr_auto] items-center gap-3.5 px-5 py-2.5 transition-colors focus-visible:-outline-offset-3 aria-[current=page]:shadow-[inset_3px_0_0_var(--link)]"
            >
              <span
                className={cn(
                  "relative z-10 grid size-7 place-items-center rounded-md border text-sm font-semibold",
                  nodeStyles[state],
                )}
              >
                {state === "done" ? (
                  <Check
                    size={16}
                    weight="bold"
                    aria-hidden
                    className="animate-in fade-in-0 zoom-in-60 ease-exit duration-240"
                  />
                ) : state === "next" ? (
                  <Play size={14} weight="fill" aria-hidden />
                ) : (
                  <span aria-hidden>{lesson.order}</span>
                )}
              </span>
              <span className="leading-snug font-medium">{lesson.title}</span>
              <span className="text-muted-foreground text-sm tabular-nums">
                {lesson.durationMin} min
              </span>
              {state === "todo" ? null : (
                <span className="sr-only">
                  {state === "done" ? "Vista" : "Sigue esta"}
                </span>
              )}
            </AppLink>
          </li>
        );
      })}
    </ol>
  );
}
