// Datos de ejemplo.
import type { Resource } from "@/types/domain";

const resource = (
  id: string,
  title: string,
  kind: Resource["kind"],
  sizeKb: number,
  day: string,
  courseId?: string,
): Resource => ({
  id,
  title,
  kind,
  sizeKb,
  createdAt: `${day}T00:00:00Z`,
  ...(courseId ? { courseId } : {}),
});

const resources: Resource[] = [
  resource("r1", "Guía de lectura de bases", "pdf", 1843, "2026-08-12", "c1"),
  resource(
    "r2",
    "Matriz de riesgos contractuales",
    "xlsx",
    212,
    "2026-08-19",
    "c1",
  ),
  resource(
    "r3",
    "Bases de ejemplo: pavimentación",
    "bases",
    4710,
    "2026-08-21",
    "c1",
  ),
  resource(
    "r4",
    "Plantilla de precio unitario",
    "xlsx",
    187,
    "2026-09-02",
    "c2",
  ),
  resource("r5", "Checklist de propuesta técnica", "pdf", 642, "2026-09-15"),
];

export async function listResources(filter?: {
  courseId?: string;
}): Promise<Resource[]> {
  return resources.filter(
    (r) => !filter?.courseId || r.courseId === filter.courseId,
  );
}
