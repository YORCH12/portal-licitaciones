// @boundary: client (motivo: estado | eventos)
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { AppLink } from "@/components/app/AppLink";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/features/identity/components/FormField";

import { createCourse } from "../mock";
import { courseSchema } from "./course-schema";

const newCourseSchema = courseSchema.extend({
  slug: z
    .string()
    .trim()
    .regex(
      /^[a-z0-9]+(-[a-z0-9]+)*$/,
      "Usa minúsculas, números y guiones. Ejemplo: precios-unitarios.",
    ),
});
type Values = z.infer<typeof newCourseSchema>;

const toSlug = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function NewCourseForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    getFieldState,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(newCourseSchema),
    defaultValues: { title: "", slug: "", summary: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    await createCourse(values);
    toast("Curso creado como borrador", {
      description: "Simulado: no se guarda y no aparecerá en la lista.",
    });
    router.push("/admin/cursos");
  });

  const field = (name: keyof Values) => ({
    id: name,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="border-border bg-card grid max-w-2xl gap-5 rounded-lg border p-6"
    >
      <FormField id="title" label="Título" error={errors.title?.message}>
        <Input
          {...field("title")}
          {...register("title", {
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
              // La dirección sigue al título hasta que se edite a mano.
              if (!getFieldState("slug").isDirty) {
                setValue("slug", toSlug(e.target.value));
              }
            },
          })}
        />
      </FormField>
      <FormField
        id="slug"
        label="Dirección del curso"
        error={errors.slug?.message}
      >
        <Input className="font-mono" {...field("slug")} {...register("slug")} />
      </FormField>
      <FormField id="summary" label="Resumen" error={errors.summary?.message}>
        <Textarea rows={4} {...field("summary")} {...register("summary")} />
      </FormField>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creando..." : "Crear curso"}
        </Button>
        <AppLink
          href="/admin/cursos"
          exact
          className={buttonVariants({ variant: "outline" })}
        >
          Cancelar
        </AppLink>
      </div>
    </form>
  );
}
