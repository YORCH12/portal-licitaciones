// @boundary: client (motivo: avance simulado en el navegador)
"use client";

import { useDemoProgress } from "@/features/platform/demo-progress";
import type { Course, Lesson } from "@/types/domain";

import { LessonRoute } from "./LessonRoute";

export function CourseRoute({
  course,
  lessons,
}: {
  course: Course;
  lessons: Lesson[];
}) {
  const { completedLessonIds } = useDemoProgress();
  return (
    <LessonRoute
      courseSlug={course.slug}
      lessons={lessons}
      completedIds={completedLessonIds}
    />
  );
}
