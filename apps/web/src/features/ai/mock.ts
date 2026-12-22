// Datos de ejemplo. No hay proveedor de IA conectado y ningún archivo se sube.
import type { AnalysisJob, AnalysisResult } from "@/types/domain";

const jobs: AnalysisJob[] = [
  {
    id: "j1",
    fileName: "bases-pavimentacion-2026.pdf",
    status: "done",
    createdAt: "2026-09-28T00:00:00Z",
  },
  {
    id: "j2",
    fileName: "bases-drenaje-sanitario.pdf",
    status: "processing",
    createdAt: "2026-10-02T00:00:00Z",
  },
  {
    id: "j3",
    fileName: "bases-escuela-primaria.pdf",
    status: "failed",
    createdAt: "2026-09-20T00:00:00Z",
  },
];

const results: AnalysisResult[] = [
  {
    jobId: "j1",
    summary:
      "Obra de pavimentación con plazo ajustado y penalización sin tope. Sin anticipo.",
    findings: [
      {
        id: "f1",
        severity: "high",
        clause: "Penalización por atraso",
        page: 47,
        summary: "0.3% diario sin tope máximo.",
        recommendation:
          "Pregunta si existe un tope en la junta de aclaraciones.",
      },
      {
        id: "f2",
        severity: "medium",
        clause: "Plazo de ejecución",
        page: 12,
        summary: "186 días naturales para el alcance descrito.",
        recommendation: "Revisa la ruta crítica antes de ofertar.",
      },
      {
        id: "f3",
        severity: "low",
        clause: "Garantía de cumplimiento",
        page: 33,
        summary: "Fianza del 10%.",
        recommendation: "Cotiza la fianza antes de cerrar tu precio.",
      },
    ],
    clarificationQuestions: [
      "¿Existe un tope a la penalización por atraso?",
      "¿Se contempla ajuste de costos?",
    ],
  },
];

export async function getAnalysisUsage() {
  return { used: 12, limit: 30 };
}

export async function listAnalysisJobs(): Promise<AnalysisJob[]> {
  return jobs;
}

export async function getAnalysisJob(
  jobId: string,
): Promise<AnalysisJob | null> {
  return jobs.find((j) => j.id === jobId) ?? null;
}

export async function getAnalysisResult(
  jobId: string,
): Promise<AnalysisResult | null> {
  return results.find((r) => r.jobId === jobId) ?? null;
}
