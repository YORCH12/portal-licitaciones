// @boundary: client (motivo: avance simulado en el navegador)
"use client";

import { FileMagnifyingGlass, Play } from "@phosphor-icons/react/dist/ssr";

import { AppLink } from "@/components/app/AppLink";
import { Mascot } from "@/components/app/Mascot";
import { PanelContainer } from "@/components/app/PageHeader";
import { TapeProgress } from "@/components/app/TapeProgress";
import { buttonVariants } from "@/components/ui/button";
import { CourseCard } from "@/features/catalog/components/CourseCard";
import { LessonRoute } from "@/features/catalog/components/LessonRoute";
import {
  countDone,
  currentCourse,
  nextLesson,
  type CourseWithLessons,
} from "@/features/catalog/next-lesson";
import { cn } from "@/lib/utils";

import { useDemoProgress } from "../demo-progress";
import { Achievements } from "./Achievements";
import { DemoNotice } from "./DemoNotice";
import { DemoWeeklyGoal } from "./DemoWeeklyGoal";

const sectionTitle = "text-[1.375rem] leading-tight font-bold";
const moreLink =
  "text-link inline-flex min-h-11 shrink-0 items-center font-semibold underline-offset-4 hover:underline";

export function HomeBoard({
  firstName,
  items,
  analysesLeft,
}: {
  firstName: string;
  items: CourseWithLessons[];
  analysesLeft: number;
}) {
  const { completedLessonIds: seen, lastLessonId } = useDemoProgress();
  const doneIn = (item: CourseWithLessons) => countDone(item.lessons, seen);

  const current = currentCourse(items, seen, lastLessonId);
  const next = current && nextLesson(current.lessons, seen);
  // Primero los empezados; el curso actual ya se ve arriba.
  const others = items
    .filter((i) => i !== current && i.lessons.length > 0)
    .sort((a, b) => Number(doneIn(b) > 0) - Number(doneIn(a) > 0))
    .slice(0, 2);
  const lessonsDone = items.reduce((sum, i) => sum + doneIn(i), 0);
  const coursesDone = items.filter(
    (i) => i.lessons.length > 0 && doneIn(i) === i.lessons.length,
  ).length;

  return (
    <PanelContainer>
      <DemoNotice />

      <section
        aria-labelledby="hello"
        className="bg-sky grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-5 rounded-xl p-5 md:gap-x-12 md:p-8"
      >
        <h1
          id="hello"
          className="text-[1.75rem] leading-tight font-bold md:self-end md:text-4xl"
        >
          Hola, {firstName}
        </h1>
        <Mascot
          pose="wave"
          className="animate-in fade-in-0 slide-in-from-right-4 ease-exit duration-500 max-sm:size-24 md:row-span-2"
        />
        <div className="col-span-full grid gap-4 md:col-span-1 md:self-start">
          {current && next ? (
            <>
              <div>
                <p className="text-muted-foreground">Sigue en tu curso</p>
                <p className="text-lg leading-snug font-semibold">
                  {next.title}
                </p>
              </div>
              <TapeProgress
                label={current.course.title}
                done={doneIn(current)}
                total={current.lessons.length}
              />
              <AppLink
                href={`/app/cursos/${current.course.slug}/${next.id}`}
                className={cn(buttonVariants(), "sm:justify-self-start")}
              >
                <Play weight="fill" aria-hidden />
                {doneIn(current) > 0 ? "Retomar" : "Empezar"} lección{" "}
                {next.order}
              </AppLink>
            </>
          ) : (
            <>
              <p className="text-lg">
                Ya viste todas las lecciones publicadas.
              </p>
              <AppLink
                href="/app/cursos"
                className={cn(buttonVariants(), "sm:justify-self-start")}
              >
                Repasar un curso
              </AppLink>
            </>
          )}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:grid-rows-[auto_1fr]">
        {current ? (
          <section aria-labelledby="route" className="grid content-start gap-3">
            <div className="flex min-h-11 items-center justify-between gap-4">
              <h2 id="route" className={sectionTitle}>
                Tu ruta
              </h2>
              <AppLink
                href={`/app/cursos/${current.course.slug}`}
                className={moreLink}
              >
                Ver curso
              </AppLink>
            </div>
            <LessonRoute
              courseSlug={current.course.slug}
              lessons={current.lessons}
              completedIds={seen}
            />
          </section>
        ) : null}
        <section
          aria-labelledby="progress"
          className="grid content-start gap-3 lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          <h2
            id="progress"
            className={cn(sectionTitle, "flex min-h-11 items-center")}
          >
            Tu avance
          </h2>
          <DemoWeeklyGoal />
          <Achievements lessonsDone={lessonsDone} coursesDone={coursesDone} />
        </section>

        <section aria-labelledby="courses" className="grid content-start gap-3">
          <div className="flex min-h-11 items-center justify-between gap-4">
            <h2 id="courses" className={sectionTitle}>
              {current ? "Otros cursos" : "Tus cursos"}
            </h2>
            <AppLink href="/app/cursos" className={moreLink}>
              Ver todos
            </AppLink>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {others.map((item) => (
              <li key={item.course.id}>
                <CourseCard
                  course={item.course}
                  done={doneIn(item)}
                  total={item.lessons.length}
                  heading="h3"
                />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section
        aria-labelledby="analyze"
        className="bg-card flex flex-wrap items-center gap-4 rounded-xl border p-5"
      >
        <FileMagnifyingGlass
          size={28}
          className="text-muted-foreground"
          aria-hidden
        />
        <div className="grow">
          <h2 id="analyze" className="text-lg font-semibold">
            Analizar unas bases
          </h2>
          <p className="text-muted-foreground text-sm">
            Te quedan {analysesLeft} análisis este mes.
          </p>
        </div>
        <AppLink
          href="/app/analizador"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "max-sm:w-full",
          )}
        >
          Ir al analizador
        </AppLink>
      </section>
    </PanelContainer>
  );
}
