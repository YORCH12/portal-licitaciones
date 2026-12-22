// @boundary: client (motivo: eventos)
"use client";

import { useRef } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import type { Course } from "@/types/domain";
import { AppImage } from "@/components/app/AppImage";
import { EmptyState } from "@/components/app/EmptyState";
import { Button } from "@/components/ui/button";
import { formatDuration } from "@/lib/format";

export function CourseCarousel({ courses }: { courses: Course[] }) {
  const trackRef = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  if (courses.length === 0)
    return (
      <EmptyState
        title="Aún no hay cursos publicados"
        description="El temario aparecerá aquí en cuanto se publique el primer curso."
      />
    );

  return (
    <div className="grid gap-4">
      <div className="flex justify-end gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label="Curso anterior"
          onClick={() => scroll(-1)}
        >
          <CaretLeft size={20} />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Curso siguiente"
          onClick={() => scroll(1)}
        >
          <CaretRight size={20} />
        </Button>
      </div>
      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label="Cursos del temario"
        className="focus-visible:ring-ring grid snap-x snap-mandatory auto-cols-[85%] grid-flow-col gap-4 overflow-x-auto scroll-smooth pb-2 focus-visible:ring-2 focus-visible:outline-none sm:auto-cols-[48%] lg:auto-cols-[31.5%]"
      >
        {courses.map((c) => (
          <li key={c.id} className="snap-start">
            <article className="border-border bg-card grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-lg border">
              <AppImage
                src={c.coverUrl}
                alt={`Portada del curso ${c.title}`}
                width={1024}
                height={656}
                className="aspect-video w-full object-cover"
              />
              <div className="grid content-start gap-2 p-5">
                <h3 className="text-lg leading-snug font-semibold">
                  {c.title}
                </h3>
                <p className="text-muted-foreground font-mono text-sm tabular-nums">
                  {c.lessonCount} lecciones · {formatDuration(c.totalMinutes)}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
