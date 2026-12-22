// @boundary: server
import { AppLink } from "@/components/app/AppLink";
import { EmptyState } from "@/components/app/EmptyState";
import { PageHeader, PanelContainer } from "@/components/app/PageHeader";
import { buttonVariants } from "@/components/ui/button";
import { formatMoney } from "@/lib/format";

import { getAdminStats } from "../mock";

export async function OverviewView() {
  const stats = await getAdminStats();
  const figures = [
    {
      label: "Suscriptores activos",
      value: String(stats.activeSubscribers),
    },
    { label: "Ingresos del mes", value: formatMoney(stats.mrrCents) },
    { label: "Altas de la semana", value: String(stats.signupsThisWeek) },
  ];

  return (
    <PanelContainer>
      <PageHeader
        title="Resumen"
        description="Así va el portal este mes. Datos de ejemplo."
        action={
          <AppLink href="/admin/cursos/nuevo" className={buttonVariants()}>
            Nuevo curso
          </AppLink>
        }
      />
      <dl className="grid gap-4 sm:grid-cols-3">
        {figures.map((f) => (
          <div
            key={f.label}
            className="border-border bg-card grid gap-2 rounded-lg border p-6"
          >
            <dt className="text-muted-foreground text-sm">{f.label}</dt>
            <dd className="font-mono text-3xl font-semibold tabular-nums lg:text-4xl">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
      <section
        aria-labelledby="actividad"
        className="border-border bg-card grid gap-4 rounded-lg border p-6"
      >
        <h2 id="actividad" className="font-semibold">
          Actividad reciente
        </h2>
        {stats.recentActivity.length === 0 ? (
          <EmptyState
            title="Sin actividad todavía"
            description="Aquí verás las altas, análisis y publicaciones."
          />
        ) : (
          <ul className="divide-border grid divide-y">
            {stats.recentActivity.map((a) => (
              <li
                key={a.id}
                className="flex flex-wrap items-baseline justify-between gap-2 py-3"
              >
                <span>{a.text}</span>
                <span className="text-muted-foreground text-sm">{a.when}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </PanelContainer>
  );
}
