// @boundary: server
import type { Course } from "@/types/domain";
import { CourseCarousel } from "./CourseCarousel";

export function CurriculumSection({ courses }: { courses: Course[] }) {
  return (
    <section id="temario" className="border-border scroll-mt-20 border-t">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-20 md:px-6">
        <div className="grid gap-3">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Te llevamos del concurso a la entrega de obra
          </h2>
          <p className="text-muted-foreground max-w-[65ch]">
            Cinco cursos en el orden en que los vas a usar: desde leer las bases
            hasta controlar tu obra ya adjudicada.
          </p>
          <p className="text-muted-foreground text-sm">
            Cursos de ejemplo: el número de lecciones y la duración son
            ilustrativos.
          </p>
        </div>
        <CourseCarousel courses={courses} />
      </div>
    </section>
  );
}
