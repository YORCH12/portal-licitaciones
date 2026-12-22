// Datos de ejemplo. No hay pasarela de pagos: la actualización es simulada.
import type { Plan, Subscription } from "@/types/domain";

const plans: Plan[] = [
  {
    id: "p-month",
    name: "Mensual",
    interval: "month",
    priceCents: 69000,
    currency: "MXN",
    aiAnalysisLimit: 30,
  },
  {
    id: "p-year",
    name: "Anual",
    interval: "year",
    priceCents: 649000,
    currency: "MXN",
    aiAnalysisLimit: 40,
  },
];

const subscription: Subscription = {
  id: "s1",
  userId: "u1",
  planId: "p-month",
  status: "active",
  currentPeriodEnd: "2026-12-14T00:00:00Z",
};

export async function listPlans(): Promise<Plan[]> {
  return plans;
}

export async function getMySubscription(): Promise<Subscription> {
  return subscription;
}

export async function requestPaymentMethodUpdate(): Promise<{ ok: true }> {
  return { ok: true };
}
