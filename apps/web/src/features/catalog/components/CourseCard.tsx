// @boundary: server
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";

import { AppImage } from "@/components/app/AppImage";
import { AppLink } from "@/components/app/AppLink";
import { Progress } from "@/components/ui/progress";
import type { Course } from "@/types/domain";

export function CourseCard({
  course,
  done,
  total,
  heading: Heading = "h2",
}: {
  course: Course;
  done: number;
  total: number;
  heading?: "h2" | "h3";
}) {
  return (
    <AppLink
      href={`/app/cursos/${course.slug}`}
      className="bg-card hover:border-input grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-xl border transition-colors duration-120"
    >
      <AppImage
        src={course.coverUrl}
        alt=""
        width={640}
        height={360}
        className="aspect-video w-full object-cover"
      />
      <div className="grid content-between gap-4 p-5">
        <Heading className="text-lg leading-snug font-semibold">
          {course.title}
        </Heading>
        <div className="grid gap-1.5 text-sm tabular-nums">
          {total === 0 ? (
            <span className="text-muted-foreground">En preparación</span>
          ) : done === total ? (
            <span className="flex items-center gap-1.5 font-semibold">
              <CheckCircle
                size={18}
                weight="fill"
                className="text-success"
                aria-hidden
              />
              Curso terminado
            </span>
          ) : done === 0 ? (
            <span className="text-muted-foreground">
              {total} {total === 1 ? "lección" : "lecciones"}
            </span>
          ) : (
            <>
              <span className="text-muted-foreground">
                {done} de {total} lecciones
              </span>
              <Progress value={done} max={total} aria-hidden />
            </>
          )}
        </div>
      </div>
    </AppLink>
  );
}
