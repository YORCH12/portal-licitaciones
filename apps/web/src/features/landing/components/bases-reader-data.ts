// Ejemplo ilustrativo del Lector de bases.
import type { Severity } from "@/types/domain";

export interface ReaderClause {
  id: string;
  title: string;
  text: string;
  severity: Severity;
  finding: string;
  question: string;
}

export const readerClauses: ReaderClause[] = [
  {
    id: "plazo",
    title: "Plazo de ejecución",
    text: "El contratista ejecutará la obra en 186 días naturales contados a partir de la fecha de inicio.",
    severity: "medium",
    finding:
      "Plazo ajustado para el alcance descrito. Revisa la ruta crítica antes de ofertar.",
    question:
      "¿El plazo considera temporada de lluvias o suspensiones por causas ajenas al contratista?",
  },
  {
    id: "garantia",
    title: "Garantía de cumplimiento",
    text: "Se exigirá fianza por el 10% del monto del contrato, vigente hasta la recepción final.",
    severity: "low",
    finding: "Porcentaje habitual. Cotiza la fianza antes de cerrar tu precio.",
    question:
      "¿La fianza puede liberarse de forma parcial conforme avanza la obra?",
  },
  {
    id: "penalizacion",
    title: "Penalización por atraso",
    text: "Se aplicará una penalización de 0.3% del monto por cada día de atraso, sin tope máximo.",
    severity: "high",
    finding:
      "No hay límite de penalización. Pregunta en la junta de aclaraciones si existe un tope.",
    question:
      "¿Existe un tope máximo para la penalización por atraso, por ejemplo el monto de la garantía?",
  },
  {
    id: "anticipo",
    title: "Anticipo",
    text: "La convocante no otorgará anticipo.",
    severity: "medium",
    finding:
      "Tendrás que financiar el arranque. Calcula tu flujo de caja de los primeros tres meses.",
    question:
      "¿Se contemplan estimaciones quincenales para reducir la carga financiera inicial?",
  },
];

export const highRiskIndex = readerClauses.findIndex(
  (c) => c.severity === "high",
);
