// @boundary: client (motivo: estado | eventos)
"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { UploadSimple } from "@phosphor-icons/react/dist/ssr";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { FormField } from "@/features/identity/components/FormField";
import type { Lesson } from "@/types/domain";

const lessonSchema = z.object({
  title: z.string().trim().min(4, "Escribe el título de la lección."),
  durationMin: z.coerce
    .number()
    .int("Usa minutos enteros.")
    .min(1, "Mínimo 1 minuto.")
    .max(240, "Máximo 240 minutos."),
});

interface Props {
  courseId: string;
  nextOrder: number;
  onCreated: (lesson: Lesson) => void;
}

export function NewLessonDialog(props: Props) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline">
            <UploadSimple size={18} aria-hidden /> Nueva lección
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nueva lección</DialogTitle>
          <DialogDescription>
            Elige la grabación en MP4. Simulado: el video no se sube.
          </DialogDescription>
        </DialogHeader>
        {/* El contenido se desmonta al cerrar y el formulario se reinicia. */}
        <LessonForm {...props} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function LessonForm({
  courseId,
  nextOrder,
  onCreated,
  onDone,
}: Props & { onDone: () => void }) {
  const [hasFile, setHasFile] = useState(false);
  const [fileError, setFileError] = useState<string>();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<
    z.input<typeof lessonSchema>,
    unknown,
    z.output<typeof lessonSchema>
  >({
    resolver: zodResolver(lessonSchema),
    defaultValues: { title: "", durationMin: "" },
  });

  const onSubmit = handleSubmit(
    (values) => {
      if (!hasFile) return setFileError("Elige el archivo de video.");
      onCreated({
        id: `local-${courseId}-${nextOrder}`,
        courseId,
        order: nextOrder,
        ...values,
        published: false,
        resourceIds: [],
      });
      toast("Lección agregada como borrador", {
        description: "Simulado: el video no se sube ni se guarda.",
      });
      onDone();
    },
    // Con otros errores también se avisa del archivo que falta.
    () => setFileError(hasFile ? undefined : "Elige el archivo de video."),
  );

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5">
      <FormField id="lesson-title" label="Título" error={errors.title?.message}>
        <Input
          id="lesson-title"
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "lesson-title-error" : undefined}
          {...register("title")}
        />
      </FormField>
      <FormField
        id="lesson-duration"
        label="Duración en minutos"
        error={errors.durationMin?.message}
      >
        <Input
          id="lesson-duration"
          type="number"
          inputMode="numeric"
          aria-invalid={!!errors.durationMin}
          aria-describedby={
            errors.durationMin ? "lesson-duration-error" : undefined
          }
          {...register("durationMin")}
        />
      </FormField>
      <FormField id="lesson-file" label="Video" error={fileError}>
        <Input
          id="lesson-file"
          type="file"
          accept="video/mp4"
          aria-invalid={!!fileError}
          aria-describedby={fileError ? "lesson-file-error" : undefined}
          onChange={(e) => {
            setFileError(undefined);
            setHasFile(!!e.target.files?.length);
          }}
        />
      </FormField>
      <DialogFooter>
        <Button type="submit">Agregar lección</Button>
      </DialogFooter>
    </form>
  );
}
