import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { brand } from "@/config/brand";
import { getCourseBySlug, listPublishedLessons } from "@/features/catalog/mock";
import { listResources } from "@/features/resources/mock";
import { LessonView } from "@/features/video/components/LessonView";
import { getMyProgress } from "@/features/video/mock";

export const metadata: Metadata = {
  title: `Lección | ${brand.name}`,
  description: "Lección del curso.",
};

export default async function LessonPage({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonId: string }>;
}) {
  const { courseSlug, lessonId } = await params;
  const course = await getCourseBySlug(courseSlug);
  if (!course) notFound();

  const [lessons, progress, resources] = await Promise.all([
    listPublishedLessons(course.id),
    getMyProgress(),
    listResources({ courseId: course.id }),
  ]);
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) notFound();

  return (
    <LessonView
      key={lesson.id}
      course={course}
      lessons={lessons}
      lesson={lesson}
      completedLessonIds={progress.completedLessonIds}
      resources={resources.filter((r) => lesson.resourceIds.includes(r.id))}
    />
  );
}
