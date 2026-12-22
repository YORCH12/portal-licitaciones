// @boundary: client (motivo: estado | eventos)
"use client";

import { useState, type FormEvent } from "react";
import { UploadSimple } from "@phosphor-icons/react/dist/ssr";
import { toast } from "sonner";

import { kindLabel } from "@/components/app/ResourceKindIcon";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormField } from "@/features/identity/components/FormField";
import type { Resource, ResourceKind } from "@/types/domain";

const MAX_MB = 50;
const kinds: ResourceKind[] = ["pdf", "xlsx", "bases", "other"];
const triggerClass = "w-full min-w-0 data-[size=default]:h-11";

export type CourseOption = { id: string; title: string };

interface Props {
  courses: CourseOption[];
  onUploaded: (resource: Resource) => void;
}

export function UploadDialog(props: Props) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button>
            <UploadSimple size={18} aria-hidden /> Subir recurso
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Subir recurso</DialogTitle>
          <DialogDescription>
            PDF, Excel o bases de concurso, hasta {MAX_MB} MB. Simulado: el
            archivo no se sube.
          </DialogDescription>
        </DialogHeader>
        {/* El contenido se desmonta al cerrar y el formulario se reinicia. */}
        <UploadForm {...props} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

// Del archivo elegido solo se lee el tamaño.
function UploadForm({
  courses,
  onUploaded,
  onDone,
}: Props & { onDone: () => void }) {
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState<ResourceKind>("pdf");
  const [courseId, setCourseId] = useState("general");
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<{ title?: string; file?: string }>({});

  const courseItems = [
    { value: "general", label: "General" },
    ...courses.map((c) => ({ value: c.id, label: c.title })),
  ];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (title.trim().length < 4) {
      next.title = "Escribe un título de al menos 4 caracteres.";
    }
    if (!file) next.file = "Elige un archivo.";
    else if (file.size > MAX_MB * 1024 * 1024) {
      next.file = `El archivo pesa más de ${MAX_MB} MB.`;
    }
    setErrors(next);
    if (next.title || next.file || !file) return;

    onUploaded({
      id: `local-${crypto.randomUUID()}`,
      title: title.trim(),
      kind,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      createdAt: new Date().toISOString(),
      ...(courseId !== "general" ? { courseId } : {}),
    });
    toast(`Agregado: ${title.trim()}`, {
      description: "Simulado: el archivo no se sube ni se guarda.",
    });
    onDone();
  };

  return (
    <form noValidate onSubmit={submit} className="grid gap-5">
      <FormField id="resource-title" label="Título" error={errors.title}>
        <Input
          id="resource-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "resource-title-error" : undefined}
        />
      </FormField>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <FormField id="resource-kind" label="Tipo">
          <Select
            items={kinds.map((k) => ({ value: k, label: kindLabel[k] }))}
            value={kind}
            onValueChange={(value) => value && setKind(value as ResourceKind)}
          >
            <SelectTrigger id="resource-kind" className={triggerClass}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {kinds.map((k) => (
                <SelectItem key={k} value={k}>
                  {kindLabel[k]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
        <FormField id="resource-course" label="Curso">
          <Select
            items={courseItems}
            value={courseId}
            onValueChange={(value) => value && setCourseId(value as string)}
          >
            <SelectTrigger id="resource-course" className={triggerClass}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {courseItems.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
      </div>
      <FormField id="resource-file" label="Archivo" error={errors.file}>
        <Input
          id="resource-file"
          type="file"
          accept=".pdf,.xlsx,.xls,.docx,.zip"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          aria-invalid={!!errors.file}
          aria-describedby={errors.file ? "resource-file-error" : undefined}
        />
      </FormField>
      <DialogFooter>
        <Button type="submit">Subir</Button>
      </DialogFooter>
    </form>
  );
}
