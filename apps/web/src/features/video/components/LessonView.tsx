// @boundary: client (motivo: estado | eventos)
"use client";

import { useEffect, useState } from "react";
import { CheckCircle, Circle, Play } from "@phosphor-icons/react/dist/ssr";
import { toast } from "sonner";

import { AppImage } from "@/components/app/AppImage";
import { AppLink } from "@/components/app/AppLink";
import { PanelContainer } from "@/components/app/PageHeader";
import { ResourceList } from "@/components/app/ResourceList";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  markLesson,
  openLesson,
  useDemoProgress,
} from "@/features/platform/demo-progress";
import { cn } from "@/lib/utils";
import type { Course, Lesson, Resource } from "@/types/domain";

import { setLessonCompleted } from "../mock";

interface LessonViewProps {
  course: Course;
  lessons: Lesson[];
  lesson: Lesson;
  resources: Resource[];
}

// La página debe montarlo con `key={lesson.id}` para reiniciar el estado.
export function LessonView({
  course,
  lessons,
  lesson,
  resources,
}: LessonViewProps) {
  const { completedLessonIds } = useDemoProgress();
  const completed = completedLessonIds.includes(lesson.id);
  const [saving, setSaving] = useState(false);
  const courseHref = `/app/cursos/${course.slug}`;
  const index = lessons.findIndex((l) => l.id === lesson.id);
  const prev = lessons[index - 1];
  const next = lessons[index + 1];

  useEffect(() => openLesson(lesson.id), [lesson.id]);

  const toggle = async () => {
    setSaving(true);
    await setLessonCompleted({ lessonId: lesson.id, completed: !completed });
    markLesson(lesson.id, !completed);
    setSaving(false);
    toast(
      !completed
        ? "Lección marcada como vista"
        : "Lección marcada como pendiente",
    );
  };

  return (
    <PanelContainer>
      <AppLink
        href={courseHref}
        exact
        className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center justify-self-start text-sm"
      >
        Volver al curso
      </AppLink>
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <div className="grid content-start gap-6">
          {/* Marcador del reproductor. El proveedor de video está pendiente. */}
          <div className="border-border bg-muted relative overflow-hidden rounded-lg border">
            <AppImage
              src={course.coverUrl}
              alt=""
              width={1280}
              height={720}
              priority
              className="aspect-video w-full object-cover opacity-60"
            />
            <div className="absolute inset-0 grid place-items-center">
              <div className="grid justify-items-center gap-2 text-center">
                <span className="bg-primary text-primary-foreground grid h-16 w-16 place-items-center rounded-full">
                  <Play size={28} weight="fill" aria-hidden />
                </span>
                <span className="bg-background/90 text-foreground rounded-md px-2 py-1 text-xs">
                  Reproductor simulado · {lesson.durationMin} min
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-start">
            <div className="grid gap-1">
              <p className="text-muted-foreground text-sm">{course.title}</p>
              <h1 className="text-2xl font-semibold tracking-tight">
                {lesson.order}. {lesson.title}
              </h1>
            </div>
            <Button
              variant={completed ? "outline" : "default"}
              onClick={toggle}
              disabled={saving}
              aria-pressed={completed}
            >
              {completed ? (
                <CheckCircle
                  size={18}
                  weight="fill"
                  className="text-success"
                  aria-hidden
                />
              ) : (
                <Circle size={18} aria-hidden />
              )}
              {completed ? "Vista" : "Marcar como vista"}
            </Button>
          </div>

          <section aria-labelledby="mat" className="grid gap-3">
            <h2 id="mat" className="text-lg font-semibold">
              Recursos de esta lección
            </h2>
            {resources.length ? (
              <ResourceList items={resources} showDate={false} />
            ) : (
              <p className="text-muted-foreground text-sm">
                Esta lección no tiene material descargable.
              </p>
            )}
          </section>

          <nav aria-label="Lecciones" className="grid grid-cols-2 gap-3">
            {prev ? (
              <AppLink
                href={`${courseHref}/${prev.id}`}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "justify-self-start",
                )}
              >
                Anterior
              </AppLink>
            ) : (
              <span />
            )}
            {next ? (
              <AppLink
                href={`${courseHref}/${next.id}`}
                className={cn(buttonVariants(), "justify-self-end")}
              >
                Siguiente lección
              </AppLink>
            ) : (
              <AppLink
                href={courseHref}
                exact
                className={cn(buttonVariants(), "justify-self-end")}
              >
                Ir al curso
              </AppLink>
            )}
          </nav>
        </div>

        <aside aria-label="Temario" className="grid content-start gap-2">
          <h2 className="text-sm font-semibold">Temario</h2>
          <ol className="divide-border border-border bg-card divide-y rounded-lg border">
            {lessons.map((l) => {
              const current = l.id === lesson.id;
              const done = completedLessonIds.includes(l.id);
              return (
                <li key={l.id}>
                  <AppLink
                    href={`${courseHref}/${l.id}`}
                    exact
                    className={cn(
                      "grid min-h-12 grid-cols-[auto_1fr] items-center gap-2 px-3 py-2 text-sm",
                      current ? "bg-muted font-medium" : "hover:bg-muted/50",
                    )}
                  >
                    {done ? (
                      <CheckCircle
                        size={18}
                        weight="fill"
                        className="text-success"
                        aria-label="Vista"
                      />
                    ) : (
                      <Circle
                        size={18}
                        className="text-muted-foreground"
                        aria-label="Pendiente"
                      />
                    )}
                    {l.order}. {l.title}
                  </AppLink>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
    </PanelContainer>
  );
}
