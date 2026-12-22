import type { Course, Lesson } from "@/types/domain";

export interface CourseWithLessons {
  course: Course;
  lessons: Lesson[];
}

// La que sigue es la primera sin ver, aunque se hayan visto otras después.
export function nextLesson(lessons: Lesson[], completedIds: string[]) {
  return lessons.find((l) => !completedIds.includes(l.id));
}

export function countDone(lessons: Lesson[], completedIds: string[]) {
  return lessons.filter((l) => completedIds.includes(l.id)).length;
}

// Curso que conviene retomar: el último abierto; si ya se terminó, uno empezado
// y, si no hay, el primero con lecciones por ver.
export function currentCourse(
  items: CourseWithLessons[],
  completedIds: string[],
  lastLessonId: string | null,
): CourseWithLessons | undefined {
  const open = items.filter((i) => nextLesson(i.lessons, completedIds));
  return (
    open.find((i) => i.lessons.some((l) => l.id === lastLessonId)) ??
    open.find((i) => countDone(i.lessons, completedIds) > 0) ??
    open[0]
  );
}
