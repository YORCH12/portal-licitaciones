// @boundary: client (motivo: estado)
"use client";

import { useState } from "react";
import type { Plan } from "@/types/domain";
import { AccessButton } from "@/components/app/AccessButton";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";

export function PlanSelector({ plans }: { plans: Plan[] }) {
  const monthly = plans.find((p) => p.interval === "month");
  const yearly = plans.find((p) => p.interval === "year");
  const [interval, setInterval] = useState<"month" | "year">("month");
  if (!monthly || !yearly) return null;
  const plan = interval === "month" ? monthly : yearly;
  const savings = monthly.priceCents * 12 - yearly.priceCents;

  return (
    <div className="border-border bg-card shadow-soft grid gap-6 rounded-lg border p-6 md:p-8">
      <fieldset className="bg-muted grid grid-cols-2 gap-1 rounded-lg p-1">
        <legend className="sr-only">Periodo de pago</legend>
        {(
          [
            ["month", "Mensual"],
            ["year", "Anual"],
          ] as const
        ).map(([value, label]) => (
          <label
            key={value}
            className={cn(
              "has-focus-visible:ring-ring grid h-11 cursor-pointer place-items-center rounded-md text-sm font-medium transition-colors duration-150 has-focus-visible:ring-2",
              interval === value
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <input
              type="radio"
              name="billing-interval"
              value={value}
              checked={interval === value}
              onChange={() => setInterval(value)}
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="grid gap-1">
        <p className="font-mono text-5xl font-medium tracking-tight tabular-nums">
          {formatMoney(plan.priceCents, plan.currency)}
          <span className="text-muted-foreground ml-2 font-sans text-base font-normal">
            {interval === "month" ? "al mes" : "al año"}
          </span>
        </p>
        <p className="text-muted-foreground text-sm">
          {interval === "year" ? (
            <>
              Ahorras{" "}
              <span className="font-mono tabular-nums">
                {formatMoney(savings, plan.currency)}
              </span>{" "}
              frente al pago mensual.
            </>
          ) : (
            <>
              Con el plan anual ahorras{" "}
              <span className="font-mono tabular-nums">
                {formatMoney(savings, plan.currency)}
              </span>
              .
            </>
          )}
        </p>
        <p className="text-muted-foreground text-sm">
          Hasta{" "}
          <span className="font-mono tabular-nums">{plan.aiAnalysisLimit}</span>{" "}
          análisis con IA al mes. Precios de ejemplo.
        </p>
      </div>
      <AccessButton action="subscribe" size="lg" />
    </div>
  );
}
