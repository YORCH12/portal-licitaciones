import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { brand } from "@/config/brand";
import { AnalysisResultView } from "@/features/ai/components/AnalysisResultView";
import { getAnalysisJob, getAnalysisResult } from "@/features/ai/mock";

export const metadata: Metadata = {
  title: `Resultado del análisis | ${brand.name}`,
  description: "Riesgos y preguntas para la junta de aclaraciones.",
};

export default async function AnalysisResultPage({
  params,
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = await params;
  const [job, result] = await Promise.all([
    getAnalysisJob(jobId),
    getAnalysisResult(jobId),
  ]);
  if (!job) notFound();

  return <AnalysisResultView job={job} result={result} />;
}
