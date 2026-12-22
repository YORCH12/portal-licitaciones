// @boundary: client (motivo: eventos)
"use client";

import { Check } from "@phosphor-icons/react/dist/ssr";

import { cn } from "@/lib/utils";

const goals = [2, 3, 5] as const;
export type WeeklyGoalDays = (typeof goals)[number];

const week = [
  ["L", "lunes"],
  ["M", "martes"],
  ["M", "miércoles"],
  ["J", "jueves"],
  ["V", "viernes"],
  ["S", "sábado"],
  ["D", "domingo"],
] as const;

// Meta semanal, sin racha: un día sin actividad no se señala como fallo.
export function WeeklyGoal({
  studiedDays,
  today,
  goal,
  onGoalChange,
}: {
  // Días con actividad: 0 es lunes y 6 es domingo.
  studiedDays: number[];
  today?: number;
  goal: WeeklyGoalDays;
  onGoalChange: (goal: WeeklyGoalDays) => void;
}) {
  const done = studiedDays.length;
  return (
    <div className="bg-card grid gap-3.5 rounded-xl border p-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h3 className="text-lg font-semibold">Meta semanal</h3>
        <p role="status" className="text-sm font-semibold tabular-nums">
          {done >= goal ? "Meta cumplida" : `${done} de ${goal} días`}
        </p>
      </div>
      <ul className="grid grid-cols-7 gap-1.5">
        {week.map(([letter, day], i) => {
          const studied = studiedDays.includes(i);
          return (
            <li key={day} className="grid justify-items-center gap-1 text-sm">
              <span
                className={cn(
                  "grid size-7 place-items-center rounded-md border",
                  studied
                    ? "border-success bg-success text-success-foreground"
                    : "border-input",
                )}
              >
                {studied ? <Check size={16} weight="bold" aria-hidden /> : null}
              </span>
              <span
                aria-hidden
                className={cn(
                  i === today && "border-link border-b-2 px-1 font-bold",
                )}
              >
                {letter}
              </span>
              <span className="sr-only">
                {day}
                {i === today ? ", hoy" : ""}:{" "}
                {studied ? "estudiaste" : "sin actividad"}
              </span>
            </li>
          );
        })}
      </ul>
      <fieldset className="border-input grid grid-cols-3 rounded-lg border">
        <legend className="sr-only">Días de estudio por semana</legend>
        {goals.map((days) => (
          <label
            key={days}
            className="hover:bg-muted has-checked:bg-muted has-checked:ring-link has-focus-visible:outline-ring relative grid min-h-11 cursor-pointer place-items-center rounded-lg transition-colors has-checked:font-semibold has-checked:ring-2 has-checked:ring-inset has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
          >
            <input
              type="radio"
              name="weekly-goal"
              value={days}
              checked={days === goal}
              onChange={() => onGoalChange(days)}
              className="sr-only"
            />
            {days} días
          </label>
        ))}
      </fieldset>
    </div>
  );
}
