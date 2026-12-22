// @boundary: client (motivo: estado | eventos)
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { updateProfile } from "../mock";
import { FormField } from "./FormField";

const profileSchema = z.object({
  name: z.string().trim().min(3, "Escribe tu nombre completo."),
  email: z.string().trim().email("Escribe un correo válido."),
});
type ProfileValues = z.infer<typeof profileSchema>;

export function ProfileForm({
  defaultValues,
}: {
  defaultValues: ProfileValues;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  const onSave = handleSubmit(async (values) => {
    await updateProfile(values);
    reset(values);
    toast("Datos guardados");
  });

  return (
    <form noValidate onSubmit={onSave} className="grid gap-5">
      <FormField id="name" label="Nombre completo" error={errors.name?.message}>
        <Input
          id="name"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
        />
      </FormField>
      <FormField id="email" label="Correo" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
      </FormField>
      <Button
        type="submit"
        className="justify-self-start"
        disabled={isSubmitting || !isDirty}
      >
        {isSubmitting ? "Guardando..." : "Guardar cambios"}
      </Button>
    </form>
  );
}
