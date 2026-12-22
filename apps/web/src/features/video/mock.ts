// Datos de ejemplo: punto de partida del avance simulado, que en pantalla lleva
// features/platform/demo-progress.ts. La escritura no llega a ningún servidor.
import type { LessonProgress } from "@/types/domain";

export const demoProgress: LessonProgress = {
  completedLessonIds: ["l1", "l2", "l4"],
  lastLessonId: "l3",
  lastPositionMin: 7,
};

export async function setLessonCompleted(input: {
  lessonId: string;
  completed: boolean;
}): Promise<{ ok: true }> {
  void input;
  return { ok: true };
}
