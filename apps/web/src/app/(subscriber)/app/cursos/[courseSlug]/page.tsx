import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { brand } from "@/config/brand";
import { CourseView } from "@/features/catalog/components/CourseView";
import { getCourseBySlug } from "@/features/catalog/mock";

export const metadata: Metadata = {
  title: `Curso | ${brand.name}`,
  description: "Detalle del curso.",
};

export default async function CoursePage({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  const { courseSlug } = await params;
  const course = await getCourseBySlug(courseSlug);
  if (!course) notFound();

  return <CourseView course={course} />;
}
