// Datos de ejemplo. El avance no se guarda: la escritura es simulada.
import type { LessonProgress } from "@/types/domain";

const progress: LessonProgress = {
  completedLessonIds: ["l1", "l2", "l4"],
  lastLessonId: "l3",
  lastPositionMin: 7,
};

export async function getMyProgress(): Promise<LessonProgress> {
  return progress;
}

export async function setLessonCompleted(input: {
  lessonId: string;
  completed: boolean;
}): Promise<{ ok: true }> {
  void input;
  return { ok: true };
}
