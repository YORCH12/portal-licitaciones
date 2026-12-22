// @boundary: server
import { Flag, Play, Stack } from "@phosphor-icons/react/dist/ssr";

import { AchievementBadge } from "@/components/app/AchievementBadge";

// Logros de ejemplo: las reglas definitivas son de R15.
export function Achievements({
  lessonsDone,
  coursesDone,
}: {
  lessonsDone: number;
  coursesDone: number;
}) {
  const items = [
    { title: "Primera lección", icon: Play, done: lessonsDone, target: 1 },
    { title: "Cinco lecciones", icon: Stack, done: lessonsDone, target: 5 },
    { title: "Primer curso", icon: Flag, done: coursesDone, target: 1 },
  ];
  return (
    <div className="bg-card grid gap-3.5 rounded-xl border p-5">
      <h3 className="text-lg font-semibold">Logros</h3>
      <ul className="grid gap-3">
        {items.map(({ title, icon, done, target }) => {
          const earned = done >= target;
          return (
            <li
              key={title}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-3"
            >
              <AchievementBadge icon={icon} earned={earned} />
              <span className="font-medium">{title}</span>
              <span className="text-muted-foreground text-sm tabular-nums">
                {earned
                  ? "Obtenido"
                  : target > 1
                    ? `${done} de ${target}`
                    : "Pendiente"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
