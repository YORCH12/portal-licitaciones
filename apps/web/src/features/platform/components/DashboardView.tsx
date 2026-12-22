// @boundary: server
import {
  FileMagnifyingGlass,
  PlayCircle,
} from "@phosphor-icons/react/dist/ssr";

import { AppLink } from "@/components/app/AppLink";
import { Mascot } from "@/components/app/Mascot";
import { PanelContainer } from "@/components/app/PageHeader";
import { ResourceList } from "@/components/app/ResourceList";
import { buttonVariants } from "@/components/ui/button";
import { getAnalysisUsage } from "@/features/ai/mock";
import { CourseCard } from "@/features/catalog/components/CourseCard";
import {
  listPublishedCourses,
  listPublishedLessons,
} from "@/features/catalog/mock";
import { getDemoUser } from "@/features/identity/mock";
import { listResources } from "@/features/resources/mock";
import { getMyProgress } from "@/features/video/mock";
import { cn } from "@/lib/utils";

const moreLink =
  "grid h-11 content-center text-sm font-medium underline-offset-4 hover:underline";

async function loadDashboard() {
  const [user, courses, progress, usage, resources] = await Promise.all([
    getDemoUser(),
    listPublishedCourses(),
    getMyProgress(),
    getAnalysisUsage(),
    listResources(),
  ]);
  const lessonsByCourse = await Promise.all(
    courses.map((c) => listPublishedLessons(c.id)),
  );
  const last =
    lessonsByCourse.flat().find((l) => l.id === progress.lastLessonId) ?? null;
  const lastCourse = courses.find((c) => c.id === last?.courseId) ?? null;
  const myCourses = courses
    .map((course, i) => ({
      course,
      done: (lessonsByCourse[i] ?? []).filter((l) =>
        progress.completedLessonIds.includes(l.id),
      ).length,
    }))
    .filter((x) => x.done > 0 || x.course.id === lastCourse?.id)
    .slice(0, 2);
  const newest = [...resources]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 3);

  return {
    firstName: user.name.split(" ")[0] ?? "",
    last,
    lastCourse,
    myCourses,
    usage,
    newest,
    totalDone: progress.completedLessonIds.length,
  };
}

export async function DashboardView() {
  const data = await loadDashboard();

  return (
    <PanelContainer>
      <section
        aria-labelledby="hello"
        className="bg-sky grid items-center gap-6 rounded-lg p-6 md:grid-cols-[1fr_auto] md:p-8"
      >
        <div className="grid gap-3">
          <h1
            id="hello"
            className="text-2xl font-semibold tracking-tight md:text-3xl"
          >
            Hola, {data.firstName}
          </h1>
          {data.last && data.lastCourse ? (
            <>
              <p className="text-muted-foreground max-w-[52ch]">
                Llevas {data.totalDone} lecciones terminadas. Te quedaste en
                &quot;{data.last.title}&quot;, del curso {data.lastCourse.title}
                .
              </p>
              <AppLink
                href={`/app/cursos/${data.lastCourse.slug}/${data.last.id}`}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "justify-self-start",
                )}
              >
                <PlayCircle size={20} aria-hidden /> Retomar lección{" "}
                {data.last.order}
              </AppLink>
            </>
          ) : (
            <>
              <p className="text-muted-foreground max-w-[52ch]">
                Todo listo para empezar. Elige un curso y ve la primera clase
                cuando quieras.
              </p>
              <AppLink
                href="/app/cursos"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "justify-self-start",
                )}
              >
                Empezar mi primer curso
              </AppLink>
            </>
          )}
        </div>
        <Mascot
          pose="wave"
          size="md"
          className="hidden justify-self-end md:block"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <section aria-labelledby="mine" className="grid content-start gap-3">
          <div className="grid grid-cols-[1fr_auto] items-center">
            <h2 id="mine" className="text-lg font-semibold">
              Mis cursos
            </h2>
            <AppLink href="/app/cursos" exact className={moreLink}>
              Ver todos
            </AppLink>
          </div>
          {data.myCourses.length === 0 ? (
            <p className="border-border text-muted-foreground rounded-lg border border-dashed p-6 text-sm">
              Aquí verás los cursos que empieces.
            </p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {data.myCourses.map(({ course, done }) => (
                <li key={course.id}>
                  <CourseCard course={course} done={done} heading="h3" />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section
          aria-labelledby="analyze"
          className="border-border bg-card grid content-start gap-3 rounded-lg border p-6"
        >
          <FileMagnifyingGlass
            size={28}
            className="text-muted-foreground"
            aria-hidden
          />
          <h2 id="analyze" className="text-lg font-semibold">
            Analizar unas bases
          </h2>
          <p className="text-muted-foreground text-sm">
            Sube el PDF de una licitación y te decimos qué cláusulas revisar
            primero.
          </p>
          <p className="text-sm">
            Te quedan {Math.max(data.usage.limit - data.usage.used, 0)} análisis
            este mes.
          </p>
          <AppLink
            href="/app/analizador"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "justify-self-start",
            )}
          >
            Ir al analizador
          </AppLink>
        </section>
      </div>

      <section aria-labelledby="new" className="grid gap-3">
        <div className="grid grid-cols-[1fr_auto] items-center">
          <h2 id="new" className="text-lg font-semibold">
            Nuevo en descargas
          </h2>
          <AppLink href="/app/biblioteca" className={moreLink}>
            Ver todas
          </AppLink>
        </div>
        {data.newest.length ? (
          <ResourceList items={data.newest} />
        ) : (
          <p className="text-muted-foreground text-sm">
            Cuando se suba material nuevo, aparecerá aquí.
          </p>
        )}
      </section>
    </PanelContainer>
  );
}
