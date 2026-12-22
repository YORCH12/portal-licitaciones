// Datos de ejemplo. Se sustituyen por el cliente generado desde OpenAPI.
import type { Course, Lesson } from "@/types/domain";

import type { CourseWithLessons } from "./next-lesson";

const courses: Course[] = [
  {
    id: "c1",
    slug: "lectura-de-bases",
    title: "Lectura de bases y análisis de riesgos",
    summary:
      "Método para leer bases de licitación y detectar cláusulas de riesgo.",
    coverUrl: "/images/cursos/lectura-de-bases.jpg",
    published: true,
    lessonCount: 14,
    totalMinutes: 340,
  },
  {
    id: "c2",
    slug: "precios-unitarios",
    title: "Catálogo de conceptos y precios unitarios",
    summary: "Integra precios unitarios con criterio y respaldo.",
    coverUrl: "/images/cursos/precios-unitarios.jpg",
    published: true,
    lessonCount: 18,
    totalMinutes: 435,
  },
  {
    id: "c3",
    slug: "programa-de-obra",
    title: "Programa de obra y ruta crítica",
    summary: "Arma un programa realista y defiende tus plazos.",
    coverUrl: "/images/cursos/programa-de-obra.jpg",
    published: true,
    lessonCount: 11,
    totalMinutes: 270,
  },
  {
    id: "c4",
    slug: "propuesta-tecnica-economica",
    title: "Propuesta técnica y económica",
    summary: "Estructura una propuesta completa y sin omisiones.",
    coverUrl: "/images/cursos/propuesta.jpg",
    published: true,
    lessonCount: 16,
    totalMinutes: 365,
  },
  {
    id: "c5",
    slug: "control-con-ia",
    title: "Control de proyecto con IA y automatización",
    summary: "Automatiza reportes y seguimiento de obra.",
    coverUrl: "/images/cursos/control-con-ia.jpg",
    published: true,
    lessonCount: 9,
    totalMinutes: 230,
  },
];

const lesson = (
  id: string,
  courseId: string,
  order: number,
  durationMin: number,
  title: string,
  resourceIds: string[] = [],
): Lesson => ({
  id,
  courseId,
  title,
  order,
  durationMin,
  published: true,
  resourceIds,
});

const lessons: Lesson[] = [
  lesson("l1", "c1", 1, 22, "Estructura de unas bases", ["r1"]),
  lesson("l2", "c1", 2, 27, "Plazos, garantías y penalizaciones", ["r2", "r3"]),
  lesson("l3", "c1", 3, 19, "Junta de aclaraciones: qué preguntar"),
  lesson("l5", "c1", 4, 24, "Matriz de riesgos de una licitación", ["r2"]),
  lesson("l4", "c2", 1, 31, "Análisis de un precio unitario", ["r4"]),
  lesson("l6", "c2", 2, 26, "Rendimientos de mano de obra"),
  lesson("l7", "c3", 1, 21, "Del catálogo al programa"),
  lesson("l8", "c4", 1, 28, "Documentos de la propuesta técnica", ["r5"]),
];

export async function listPublishedCourses(): Promise<Course[]> {
  return courses.filter((c) => c.published);
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  return courses.find((c) => c.published && c.slug === slug) ?? null;
}

export async function listPublishedLessons(
  courseId: string,
): Promise<Lesson[]> {
  return lessons
    .filter((l) => l.published && l.courseId === courseId)
    .sort((a, b) => a.order - b.order);
}

export async function listCoursesWithLessons(): Promise<CourseWithLessons[]> {
  const published = await listPublishedCourses();
  return Promise.all(
    published.map(async (course) => ({
      course,
      lessons: await listPublishedLessons(course.id),
    })),
  );
}

// Lecturas de administración: incluyen borradores.
export async function listAllCourses(): Promise<Course[]> {
  return courses;
}

export async function getCourseById(id: string): Promise<Course | null> {
  return courses.find((c) => c.id === id) ?? null;
}

export async function listAllLessons(courseId: string): Promise<Lesson[]> {
  return lessons
    .filter((l) => l.courseId === courseId)
    .sort((a, b) => a.order - b.order);
}
