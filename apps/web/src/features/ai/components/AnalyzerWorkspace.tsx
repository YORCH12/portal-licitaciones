// @boundary: client (motivo: estado | eventos)
"use client";

import { useEffect, useRef, useState } from "react";
import { UploadSimple, XCircle } from "@phosphor-icons/react/dist/ssr";

import { AppLink } from "@/components/app/AppLink";
import { EmptyState } from "@/components/app/EmptyState";
import { JobStatusLabel } from "@/components/app/JobStatusLabel";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { AnalysisJob } from "@/types/domain";

const MAX_MB = 25;

function FailedLabel() {
  return (
    <span className="text-destructive inline-grid grid-cols-[auto_auto] items-center gap-1.5 text-sm font-medium">
      <XCircle size={16} weight="bold" aria-hidden />
      No se pudo analizar.
    </span>
  );
}

// Simulación: solo se leen el nombre, el tipo y el tamaño del archivo. Nada se
// sube ni se guarda, y lo agregado se pierde al salir de la pantalla.
export function AnalyzerWorkspace({
  initialJobs,
  usage,
}: {
  initialJobs: AnalysisJob[];
  usage: { used: number; limit: number };
}) {
  const [local, setLocal] = useState<AnalysisJob[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);
  const nextId = useRef(1);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const jobs = [...local, ...initialJobs];
  const used = usage.used + local.length;
  const atLimit = used >= usage.limit;
  const pickFile = () => inputRef.current?.click();

  const handleFile = (file: File | undefined) => {
    setError(null);
    // El límite también aplica a archivos arrastrados, no solo al botón.
    if (!file || atLimit) return;
    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      return setError("Sube un archivo PDF.");
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      return setError(
        `El archivo pesa más de ${MAX_MB} MB. Divide las bases o comprímelas.`,
      );
    }
    const id = `local-${nextId.current++}`;
    setLocal((list) => [
      {
        id,
        fileName: file.name,
        status: "queued",
        createdAt: new Date().toISOString(),
      },
      ...list,
    ]);
    timers.current.push(
      window.setTimeout(
        () =>
          setLocal((list) =>
            list.map((j) => (j.id === id ? { ...j, status: "processing" } : j)),
          ),
        1500,
      ),
    );
  };

  return (
    <>
      <div className="grid gap-4">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            handleFile(e.dataTransfer.files[0]);
          }}
          className={cn(
            "grid justify-items-center gap-3 rounded-lg border-2 border-dashed px-6 py-12 text-center",
            drag ? "border-primary bg-primary/10" : "border-border bg-card",
          )}
        >
          <UploadSimple
            size={36}
            className="text-muted-foreground"
            aria-hidden
          />
          <p className="text-lg font-medium">Arrastra aquí tu PDF</p>
          <p className="text-muted-foreground text-sm">
            Hasta {MAX_MB} MB. El análisis tarda de 2 a 6 minutos.
          </p>
          <input
            ref={inputRef}
            id="file"
            type="file"
            accept="application/pdf,.pdf"
            aria-label="Archivo PDF"
            tabIndex={-1}
            className="sr-only"
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <Button
            size="lg"
            onClick={pickFile}
            disabled={atLimit}
            aria-describedby={error ? "file-error" : undefined}
          >
            Subir PDF
          </Button>
          {error && (
            <p
              id="file-error"
              role="alert"
              className="text-destructive text-sm"
            >
              {error}
            </p>
          )}
          {atLimit && (
            <p className="text-muted-foreground text-sm">
              Llegaste al límite de tu plan. Se renueva en tu próximo cobro.
            </p>
          )}
        </div>
        <p className="text-muted-foreground text-sm">
          Te quedan{" "}
          <span className="text-foreground font-medium tabular-nums">
            {Math.max(usage.limit - used, 0)}
          </span>{" "}
          análisis este mes. Datos de ejemplo.
        </p>
      </div>

      <section aria-labelledby="hist" className="grid gap-3">
        <h2 id="hist" className="text-lg font-semibold">
          Tus análisis
        </h2>
        {jobs.length === 0 ? (
          <EmptyState
            pose="think"
            title="Aún no analizas ninguna base"
            description="Sube tu primer PDF y aquí verás qué cláusulas atender."
            action={<Button onClick={pickFile}>Subir PDF</Button>}
          />
        ) : (
          <ul className="divide-border border-border bg-card divide-y rounded-lg border">
            {jobs.map((j) => (
              <li
                key={j.id}
                className="grid grid-cols-[1fr_auto] items-center gap-3 p-4 md:grid-cols-[1fr_8rem_8rem_auto]"
              >
                <div className="grid min-w-0">
                  <span className="truncate font-medium">{j.fileName}</span>
                  <span className="text-muted-foreground text-xs md:hidden">
                    {formatDate(j.createdAt)}
                  </span>
                </div>
                <span className="text-muted-foreground hidden text-sm md:block">
                  {formatDate(j.createdAt)}
                </span>
                <span className="hidden md:block">
                  {j.status === "failed" ? (
                    <FailedLabel />
                  ) : (
                    <JobStatusLabel status={j.status} />
                  )}
                </span>
                {j.status === "done" ? (
                  <AppLink
                    href={`/app/analizador/${j.id}`}
                    className={buttonVariants({ variant: "outline" })}
                  >
                    Ver resultado
                  </AppLink>
                ) : j.status === "failed" ? (
                  <Button
                    variant="outline"
                    onClick={pickFile}
                    disabled={atLimit}
                  >
                    Subir PDF
                  </Button>
                ) : (
                  <span className="md:hidden">
                    <JobStatusLabel status={j.status} />
                  </span>
                )}
                {j.status === "failed" && (
                  <p className="text-muted-foreground col-span-full text-sm">
                    <span className="md:hidden">
                      <FailedLabel />{" "}
                    </span>
                    Sube el archivo de nuevo. Si es un escaneo, súbelo con
                    reconocimiento de texto.
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
