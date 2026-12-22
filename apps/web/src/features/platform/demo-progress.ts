// @boundary: client (motivo: estado guardado en el navegador)
"use client";

// Avance simulado del prototipo: vive en sessionStorage, así que se comparte
// entre pantallas y se pierde al cerrar la pestaña. R15 lo sustituye por datos
// reales; las reglas de la meta y de los logros se definen ahí.
import { useSyncExternalStore } from "react";
import { z } from "zod";

import { demoProgress } from "@/features/video/mock";

const KEY = "apcom-demo-progress";

const schema = z.object({
  completedLessonIds: z.array(z.string()),
  lastLessonId: z.string().nullable(),
  weeklyGoal: z.union([z.literal(2), z.literal(3), z.literal(5)]),
});
export type DemoProgress = z.infer<typeof schema>;

const initial: DemoProgress = {
  completedLessonIds: demoProgress.completedLessonIds,
  lastLessonId: demoProgress.lastLessonId,
  weeklyGoal: 3,
};

// La semana de ejemplo es fija: hoy es jueves (0 es lunes).
export const demoToday = 3;
const earlierDays = [0, 1];

let state: DemoProgress | null = null;
const listeners = new Set<() => void>();

function read(): DemoProgress {
  try {
    const raw = sessionStorage.getItem(KEY);
    const parsed = schema.safeParse(raw ? JSON.parse(raw) : null);
    return parsed.success ? parsed.data : initial;
  } catch {
    return initial;
  }
}

function getSnapshot() {
  state ??= read();
  return state;
}

function update(patch: Partial<DemoProgress>) {
  state = { ...getSnapshot(), ...patch };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Sin almacenamiento, el avance dura hasta recargar la página.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

export function useDemoProgress(): DemoProgress {
  return useSyncExternalStore(subscribe, getSnapshot, () => initial);
}

export function markLesson(lessonId: string, completed: boolean) {
  const rest = getSnapshot().completedLessonIds.filter((id) => id !== lessonId);
  update({ completedLessonIds: completed ? [...rest, lessonId] : rest });
}

export function openLesson(lessonId: string) {
  update({ lastLessonId: lessonId });
}

export function setWeeklyGoal(weeklyGoal: DemoProgress["weeklyGoal"]) {
  update({ weeklyGoal });
}

export function resetDemoProgress() {
  update(initial);
}

// Hoy cuenta si se marcó alguna lección que no venía vista en el ejemplo.
export function studiedDays({ completedLessonIds }: DemoProgress): number[] {
  const studiedToday = completedLessonIds.some(
    (id) => !initial.completedLessonIds.includes(id),
  );
  return studiedToday ? [...earlierDays, demoToday] : earlierDays;
}
