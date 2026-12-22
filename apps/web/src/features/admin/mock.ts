// Datos de ejemplo del panel. No hay API: las escrituras son simuladas, no
// guardan ni suben nada y no autorizan.
import type { SubscriptionStatus, User } from "@/types/domain";

const stats = {
  activeSubscribers: 214,
  mrrCents: 14766000,
  signupsThisWeek: 12,
  recentActivity: [
    {
      id: "a1",
      text: "Laura Méndez se suscribió al plan anual",
      when: "Hace 2 horas",
    },
    {
      id: "a2",
      text: "Carlos Ruiz analizó unas bases de licitación",
      when: "Hace 3 horas",
    },
    {
      id: "a3",
      text: "Se publicó la lección Garantías y fianzas",
      when: "Ayer",
    },
    { id: "a4", text: "Ana Torres actualizó su forma de pago", when: "Ayer" },
    {
      id: "a5",
      text: "Se subió el formato Catálogo de conceptos",
      when: "Hace 2 días",
    },
  ],
};

export type AdminUser = User & { subscriptionStatus: SubscriptionStatus };

const user = (
  id: string,
  name: string,
  email: string,
  subscriptionStatus: SubscriptionStatus,
  role: User["role"] = "subscriber",
): AdminUser => ({ id, name, email, role, subscriptionStatus });

const users: AdminUser[] = [
  user("u1", "Mariana Ochoa Villaseñor", "mariana.ochoa@ejemplo.mx", "active"),
  user("u2", "Andrés Quiroga Lemus", "andres.quiroga@ejemplo.mx", "past_due"),
  user("u3", "Lucía Barragán Ortiz", "lucia.barragan@ejemplo.mx", "canceled"),
  user("u4", "Tomás Echeverría Nava", "tomas.echeverria@ejemplo.mx", "active"),
];

export async function getAdminStats() {
  return stats;
}

export async function listUsers(): Promise<AdminUser[]> {
  return users;
}

export async function createCourse(input: {
  title: string;
  slug: string;
  summary: string;
}): Promise<{ ok: true }> {
  void input;
  return { ok: true };
}

export async function updateCourse(input: {
  id: string;
  title: string;
  summary: string;
  published: boolean;
}): Promise<{ ok: true }> {
  void input;
  return { ok: true };
}
