// @boundary: server
import { CaretDown } from "@phosphor-icons/react/dist/ssr";

import { AppLink } from "@/components/app/AppLink";
import { EmptyState } from "@/components/app/EmptyState";
import { Mascot } from "@/components/app/Mascot";
import { PanelContainer } from "@/components/app/PageHeader";
import { SeverityLabel } from "@/components/app/SeverityLabel";
import { buttonVariants } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import type { AnalysisJob, AnalysisResult } from "@/types/domain";

import { CopyQuestionsButton } from "./CopyQuestionsButton";

const order = { high: 0, medium: 1, low: 2 } as const;

interface AnalysisResultViewProps {
  job: AnalysisJob;
  result: AnalysisResult | null;
}

export function AnalysisResultView({ job, result }: AnalysisResultViewProps) {
  return (
    <PanelContainer>
      <AppLink
        href="/app/analizador"
        exact
        className="text-muted-foreground hover:text-foreground grid h-11 content-center justify-self-start text-sm"
      >
        Volver a tus análisis
      </AppLink>
      {job.status === "failed" ? (
        <EmptyState
          pose="think"
          title="No se pudo analizar"
          description="Sube el archivo de nuevo. Si es un escaneo, súbelo con reconocimiento de texto."
          action={
            <AppLink href="/app/analizador" exact className={buttonVariants()}>
              Subir PDF
            </AppLink>
          }
        />
      ) : job.status === "done" && result ? (
        <Report job={job} result={result} />
      ) : (
        <EmptyState
          pose="read"
          title="Analizando tus bases"
          description={`Estamos leyendo ${job.fileName}. Suele tardar unos minutos; puedes salir y volver después.`}
          action={
            <AppLink
              href="/app/analizador"
              exact
              className={buttonVariants({ variant: "outline" })}
            >
              Ver tus análisis
            </AppLink>
          }
        />
      )}
    </PanelContainer>
  );
}

function Report({ job, result }: { job: AnalysisJob; result: AnalysisResult }) {
  const findings = [...result.findings].sort(
    (a, b) => order[a.severity] - order[b.severity],
  );

  return (
    <div className="grid gap-8">
      <header className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
        <div className="grid gap-2">
          <p className="text-muted-foreground text-sm">
            {job.fileName} · {formatDate(job.createdAt)}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Tu análisis está listo
          </h1>
          <p className="max-w-[65ch]">{result.summary}</p>
        </div>
        <Mascot pose="cheer" size="sm" framed className="hidden md:block" />
      </header>

      <section aria-labelledby="first" className="grid gap-3">
        <h2 id="first" className="text-lg font-semibold">
          Qué revisar primero
        </h2>
        <ul className="grid gap-3">
          {findings.map((f, i) => (
            <li key={f.id} className="border-border bg-card rounded-lg border">
              <details className="group">
                <summary className="focus-visible:ring-ring grid cursor-pointer list-none gap-2 rounded-lg p-5 focus-visible:ring-2 focus-visible:outline-none sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-4">
                  <SeverityLabel
                    severity={f.severity}
                    className="justify-self-start"
                  />
                  <div className="grid gap-0.5">
                    <h3 className="font-semibold">{f.clause}</h3>
                    <p className="text-muted-foreground text-sm">
                      {f.recommendation}
                    </p>
                  </div>
                  <span className="inline-grid min-h-11 grid-cols-[auto_auto] items-center gap-1 justify-self-start text-sm font-medium">
                    Ver detalle
                    <CaretDown
                      size={16}
                      aria-hidden
                      className="transition-transform duration-150 group-open:rotate-180"
                    />
                  </span>
                </summary>
                <dl className="border-border grid gap-x-6 gap-y-2 border-t p-5 text-sm sm:grid-cols-[auto_1fr]">
                  <dt className="text-muted-foreground">Página</dt>
                  <dd className="font-mono tabular-nums">{f.page}</dd>
                  <dt className="text-muted-foreground">Lo que dice</dt>
                  <dd>{f.summary}</dd>
                  {result.clarificationQuestions[i] && (
                    <>
                      <dt className="text-muted-foreground">
                        Pregunta sugerida
                      </dt>
                      <dd>{result.clarificationQuestions[i]}</dd>
                    </>
                  )}
                </dl>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="qs"
        className="border-border bg-card grid gap-3 rounded-lg border p-6"
      >
        <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
          <h2 id="qs" className="text-lg font-semibold">
            Preguntas para la junta de aclaraciones
          </h2>
          <CopyQuestionsButton
            text={result.clarificationQuestions.join("\n")}
          />
        </div>
        <ul className="divide-border grid gap-2 divide-y text-sm">
          {result.clarificationQuestions.map((q) => (
            <li key={q} className="pt-2 first:pt-0">
              {q}
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground text-xs">
          Resultado generado con IA. Revísalo antes de usarlo en tu propuesta.
          Datos de ejemplo.
        </p>
      </section>
    </div>
  );
}
