// @boundary: server
import {
  Hourglass,
  ListChecks,
  UploadSimple,
} from "@phosphor-icons/react/dist/ssr";

import { PageHeader, PanelContainer } from "@/components/app/PageHeader";

import { getAnalysisUsage, listAnalysisJobs } from "../mock";
import { AnalyzerWorkspace } from "./AnalyzerWorkspace";

const steps = [
  { text: "Sube el PDF", Icon: UploadSimple },
  { text: "Espera unos minutos", Icon: Hourglass },
  { text: "Revisa qué cláusulas atender", Icon: ListChecks },
];

export async function AnalyzerView() {
  const [jobs, usage] = await Promise.all([
    listAnalysisJobs(),
    getAnalysisUsage(),
  ]);

  return (
    <PanelContainer>
      <PageHeader
        title="Analiza tus bases de licitación"
        description="Te decimos qué cláusulas atender y qué preguntar en la junta de aclaraciones."
      />
      <ul aria-label="Cómo funciona" className="grid gap-3 sm:grid-cols-3">
        {steps.map(({ text, Icon }) => (
          <li
            key={text}
            className="bg-sky grid grid-cols-[auto_1fr] items-center gap-3 rounded-lg p-4 text-sm font-medium"
          >
            <Icon size={22} aria-hidden /> {text}
          </li>
        ))}
      </ul>
      <AnalyzerWorkspace initialJobs={jobs} usage={usage} />
    </PanelContainer>
  );
}
