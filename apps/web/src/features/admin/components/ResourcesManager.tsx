// @boundary: client (motivo: estado | eventos)
"use client";

import { useState } from "react";
import { FolderOpen, Trash } from "@phosphor-icons/react/dist/ssr";
import { toast } from "sonner";

import { EmptyState } from "@/components/app/EmptyState";
import { PageHeader } from "@/components/app/PageHeader";
import { kindLabel, ResourceKindIcon } from "@/components/app/ResourceKindIcon";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { formatDate, formatSize } from "@/lib/format";
import type { Resource } from "@/types/domain";

import { UploadDialog, type CourseOption } from "./UploadDialog";

// La lista vive solo en la pantalla: nada se sube ni se borra de verdad.
export function ResourcesManager({
  initialResources,
  courses,
}: {
  initialResources: Resource[];
  courses: CourseOption[];
}) {
  const [items, setItems] = useState(initialResources);
  const courseName = (id?: string) =>
    courses.find((c) => c.id === id)?.title ?? "General";

  const remove = (resource: Resource) => {
    setItems((list) => list.filter((r) => r.id !== resource.id));
    toast(`Eliminado: ${resource.title}`, {
      description: "Simulado: al recargar vuelve a aparecer.",
    });
  };

  const upload = (
    <UploadDialog
      courses={courses}
      onUploaded={(resource) => setItems((list) => [resource, ...list])}
    />
  );

  return (
    <>
      <PageHeader
        title="Recursos"
        description="PDFs, Excels y bases que descargan los suscriptores."
        action={upload}
      />
      {items.length === 0 ? (
        <EmptyState
          icon={<FolderOpen size={28} aria-hidden />}
          title="Aún no hay recursos"
          description="Sube el primer archivo para que aparezca en la biblioteca."
        />
      ) : (
        <ul className="divide-border border-border bg-card divide-y rounded-lg border">
          {items.map((r) => (
            <li
              key={r.id}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-4 md:grid-cols-[auto_minmax(0,1fr)_minmax(0,14rem)_5rem_7rem_auto]"
            >
              <span className="bg-muted text-muted-foreground grid size-10 place-items-center rounded-md">
                <ResourceKindIcon kind={r.kind} />
              </span>
              <div className="grid min-w-0 gap-0.5">
                <span className="truncate font-medium">{r.title}</span>
                <span className="text-muted-foreground truncate text-xs md:hidden">
                  {kindLabel[r.kind]} · {formatSize(r.sizeKb)} ·{" "}
                  {courseName(r.courseId)}
                </span>
              </div>
              <span className="text-muted-foreground hidden truncate text-sm md:block">
                {courseName(r.courseId)}
              </span>
              <span className="text-muted-foreground hidden text-sm tabular-nums md:block">
                {formatSize(r.sizeKb)}
              </span>
              <span className="text-muted-foreground hidden text-sm md:block">
                {formatDate(r.createdAt)}
              </span>
              <AlertDialog>
                <AlertDialogTrigger
                  render={
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={`Eliminar ${r.title}`}
                    >
                      <Trash size={18} aria-hidden />
                    </Button>
                  }
                />
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>¿Eliminar este recurso?</AlertDialogTitle>
                    <AlertDialogDescription>
                      &quot;{r.title}&quot; deja de estar disponible para los
                      suscriptores. Esta acción no se puede deshacer.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction
                      variant="destructive"
                      onClick={() => remove(r)}
                    >
                      Eliminar
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
