// @boundary: client (motivo: estado | eventos)
"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ListBullets } from "@phosphor-icons/react/dist/ssr";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { EmptyState } from "@/components/app/EmptyState";
import { PublishLabel } from "@/components/app/PublishLabel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/features/identity/components/FormField";
import { formatDuration } from "@/lib/format";
import type { Course, Lesson } from "@/types/domain";

import { updateCourse } from "../mock";
import { courseSchema } from "./course-schema";
import { NewLessonDialog } from "./NewLessonDialog";

type Values = z.infer<typeof courseSchema>;

// Los cambios y las lecciones nuevas viven solo en la pantalla.
export function CourseEditor({
  course,
  initialLessons,
}: {
  course: Course;
  initialLessons: Lesson[];
}) {
  const [published, setPublished] = useState(course.published);
  const [lessons, setLessons] = useState(initialLessons);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(courseSchema),
    defaultValues: { title: course.title, summary: course.summary },
  });

  const onSave = handleSubmit(async (values) => {
    await updateCourse({ id: course.id, ...values, published });
    reset(values);
    toast("Cambios guardados", {
      description: "Simulado: al recargar vuelven los datos de ejemplo.",
    });
  });

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section
        aria-labelledby="datos"
        className="border-border bg-card grid content-start gap-5 rounded-lg border p-6"
      >
        <div className="grid grid-cols-[1fr_auto] items-center gap-3">
          <h1 id="datos" className="text-xl font-semibold">
            Editar curso
          </h1>
          <PublishLabel published={published} />
        </div>
        <form noValidate onSubmit={onSave} className="grid gap-5">
          <FormField id="title" label="Título" error={errors.title?.message}>
            <Input
              id="title"
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "title-error" : undefined}
              {...register("title")}
            />
          </FormField>
          <FormField
            id="summary"
            label="Resumen"
            error={errors.summary?.message}
          >
            <Textarea
              id="summary"
              rows={4}
              aria-invalid={!!errors.summary}
              aria-describedby={errors.summary ? "summary-error" : undefined}
              {...register("summary")}
            />
          </FormField>
          <div className="border-border grid grid-cols-[1fr_auto] items-center gap-3 rounded-md border p-4">
            <div className="grid gap-0.5">
              <Label htmlFor="published">Publicado</Label>
              <span
                id="published-help"
                className="text-muted-foreground text-xs"
              >
                {lessons.length === 0
                  ? "Agrega al menos una lección para publicar."
                  : "Los suscriptores lo ven en Cursos."}
              </span>
            </div>
            <Switch
              id="published"
              checked={published}
              onCheckedChange={setPublished}
              // Sin lecciones no se puede publicar, pero sí despublicar.
              disabled={lessons.length === 0 && !published}
              aria-describedby="published-help"
            />
          </div>
          <Button
            type="submit"
            className="justify-self-start"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Guardando..." : "Guardar cambios"}
          </Button>
        </form>
      </section>

      <section aria-labelledby="lecciones" className="grid content-start gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="lecciones" className="text-lg font-semibold">
            Lecciones ({lessons.length})
          </h2>
          <NewLessonDialog
            courseId={course.id}
            nextOrder={lessons.length + 1}
            onCreated={(lesson) => setLessons((list) => [...list, lesson])}
          />
        </div>
        {lessons.length === 0 ? (
          <EmptyState
            icon={<ListBullets size={28} aria-hidden />}
            title="Sin lecciones"
            description="Sube la primera grabación para poder publicar el curso."
          />
        ) : (
          <ol className="divide-border border-border bg-card divide-y rounded-lg border">
            {lessons.map((l) => (
              <li
                key={l.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4"
              >
                <div className="grid min-w-0 gap-0.5">
                  <span className="truncate font-medium">
                    {l.order}. {l.title}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {formatDuration(l.durationMin)} · {l.resourceIds.length}{" "}
                    {l.resourceIds.length === 1 ? "archivo" : "archivos"}
                  </span>
                </div>
                <PublishLabel published={l.published} />
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
