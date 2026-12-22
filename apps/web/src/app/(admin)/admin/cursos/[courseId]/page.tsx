import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AppLink } from "@/components/app/AppLink";
import { PanelContainer } from "@/components/app/PageHeader";
import { brand } from "@/config/brand";
import { CourseEditor } from "@/features/admin/components/CourseEditor";
import { getCourseById, listAllLessons } from "@/features/catalog/mock";

export const metadata: Metadata = {
  title: `Editar curso | ${brand.name}`,
  description: "Edita un curso y sus lecciones.",
};

export default async function Page({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = await getCourseById(courseId);
  if (!course) notFound();
  const lessons = await listAllLessons(course.id);

  return (
    <PanelContainer>
      <AppLink
        href="/admin/cursos"
        exact
        className="text-muted-foreground hover:text-foreground justify-self-start text-sm"
      >
        Volver a cursos
      </AppLink>
      <CourseEditor key={course.id} course={course} initialLessons={lessons} />
    </PanelContainer>
  );
}
