// @boundary: client (motivo: estado | eventos)
"use client";

import { useState } from "react";
import { CreditCard, Warning } from "@phosphor-icons/react/dist/ssr";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { formatDate, formatDayMonth, formatMoney } from "@/lib/format";
import type { Plan, Subscription } from "@/types/domain";

import { requestPaymentMethodUpdate } from "../mock";

export function PlanPanel({
  subscription,
  plan,
}: {
  subscription: Subscription;
  plan: Plan | null;
}) {
  const [paying, setPaying] = useState(false);
  const pastDue = subscription.status === "past_due";
  const end = subscription.currentPeriodEnd;

  const onPay = async () => {
    setPaying(true);
    await requestPaymentMethodUpdate();
    setPaying(false);
    toast("Pago simulado", {
      description: "En producción se abre el portal de pagos.",
    });
  };

  return (
    <section
      aria-labelledby="sus"
      className="border-border bg-card grid content-start gap-5 rounded-lg border p-6"
    >
      <h2 id="sus" className="text-lg font-semibold">
        Tu plan
      </h2>
      <div className="grid gap-4">
        {pastDue && (
          <div
            role="alert"
            className="border-destructive/40 bg-destructive/5 grid grid-cols-[auto_1fr] gap-3 rounded-md border p-4 text-sm"
          >
            <Warning size={20} className="text-destructive" aria-hidden />
            <p>
              El cobro del {formatDate(end)} no se pudo realizar. Actualiza tu
              método de pago para recuperar el acceso.
            </p>
          </div>
        )}
        {plan && (
          <div className="grid gap-1">
            <p className="text-2xl font-semibold">Plan {plan.name}</p>
            <p className="text-muted-foreground text-sm tabular-nums">
              {formatMoney(plan.priceCents, plan.currency)} al{" "}
              {plan.interval === "month" ? "mes" : "año"} ·{" "}
              {plan.aiAnalysisLimit} análisis con IA al mes
            </p>
            <p
              className={
                pastDue ? "text-destructive font-medium" : "font-medium"
              }
            >
              {pastDue ? "Venció el" : "Se renueva el"} {formatDayMonth(end)}
            </p>
          </div>
        )}
        <Button
          onClick={onPay}
          disabled={paying}
          variant={pastDue ? "default" : "outline"}
          className="justify-self-start"
        >
          <CreditCard size={18} aria-hidden />
          {paying
            ? "Abriendo..."
            : pastDue
              ? "Reactivar suscripción"
              : "Administrar suscripción"}
        </Button>
        <p className="text-muted-foreground text-xs">
          Los pagos se gestionan en el portal del procesador. Datos de ejemplo.
        </p>
      </div>
    </section>
  );
}
