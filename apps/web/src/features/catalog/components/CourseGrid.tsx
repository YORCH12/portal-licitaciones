// @boundary: client (motivo: avance simulado en el navegador)
"use client";

import { useDemoProgress } from "@/features/platform/demo-progress";

import { countDone, type CourseWithLessons } from "../next-lesson";
import { CourseCard } from "./CourseCard";

export function CourseGrid({ items }: { items: CourseWithLessons[] }) {
  const { completedLessonIds } = useDemoProgress();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ course, lessons }) => (
        <li key={course.id}>
          <CourseCard
            course={course}
            done={countDone(lessons, completedLessonIds)}
            total={lessons.length}
          />
        </li>
      ))}
    </ul>
  );
}
